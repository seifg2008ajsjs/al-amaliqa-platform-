'use strict';
/* QBank custom exams («امتحاناتي الخاصة») — pure validation/grading logic.
   No AI, no external dependencies. Server owns persistence/auth/notifications. */
const crypto = require('crypto');

const TRACKS = ['all', 'amma', 'azhar'];
const STATUSES = ['draft', 'scheduled', 'published', 'closed'];
const ANSWER_TIMINGS = ['after-submit', 'after-close', 'never'];
const MAX_QUESTIONS = 200;
const MAX_IMAGE_BYTES = 1500 * 1024; /* decoded bytes per question image */
const MAX_TOTAL_IMAGE_BYTES = 6 * 1024 * 1024;

const str = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 500);
const int = (v, def, min, max) => {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
};
const bool = (v, def) => v === undefined ? !!def : !!v;
const idOk = (v) => /^[A-Za-z0-9][A-Za-z0-9_-]{2,63}$/.test(String(v || ''));

function validImage(v) {
  const s = String(v || '').trim();
  if (!s) return { ok: true, value: '', bytes: 0 };
  /* repo/public asset path (Muse-published exams) */
  if (/^\/[A-Za-z0-9._\-/]+$/.test(s) && !s.includes('..') &&
      /\.(png|jpe?g|webp|gif|svg)$/i.test(s) && s.length <= 300)
    return { ok: true, value: s, bytes: 0 };
  const m = s.match(/^data:image\/(png|jpe?g|webp|gif);base64,([A-Za-z0-9+/=]+)$/);
  if (!m) return { ok: false, error: 'صورة السؤال لازم تكون PNG/JPG/WebP/GIF أو مسار صورة داخل المنصة' };
  let bytes = 0;
  try { bytes = Buffer.from(m[2], 'base64').length; } catch { bytes = 0; }
  if (!bytes || bytes > MAX_IMAGE_BYTES)
    return { ok: false, error: 'صورة السؤال أكبر من 1.5MB — صغّرها وحاول تاني' };
  return { ok: true, value: s, bytes };
}

function normalizeQuestion(raw, index) {
  const q = raw && typeof raw === 'object' ? raw : {};
  const type = q.type === 'essay' ? 'essay' : 'mcq';
  const text = str(q.text || q.question || q.q, 4000);
  const passage = str(q.passage, 8000);
  const image = validImage(q.image || q.figure || '');
  const errors = [];
  if (!text && !image.value) errors.push('سؤال ' + (index + 1) + ': نص السؤال أو صورته مطلوب');
  if (!image.ok) errors.push('سؤال ' + (index + 1) + ': ' + image.error);
  let options = [], correct = -1, correctAny = [];
  if (type === 'mcq') {
    options = (Array.isArray(q.options) ? q.options : Array.isArray(q.o) ? q.o : [])
      .map(o => str(o, 1000)).filter(Boolean).slice(0, 6);
    if (options.length < 2) errors.push('سؤال ' + (index + 1) + ': الاختياري محتاج اختيارين على الأقل');
    if (new Set(options).size !== options.length)
      errors.push('سؤال ' + (index + 1) + ': فيه اختيارات مكررة');
    correct = Number.isInteger(q.correct) ? q.correct
      : Number.isInteger(q.c) ? q.c
      : Number.isInteger(q.answer) ? q.answer - 1 : -1;
    correctAny = (Array.isArray(q.correctAny) ? q.correctAny : [])
      .filter(n => Number.isInteger(n) && n >= 0 && n < options.length);
    if (correctAny.length && (correct < 0 || correct >= options.length)) correct = correctAny[0];
    if (correct < 0 || correct >= options.length)
      errors.push('سؤال ' + (index + 1) + ': رقم الإجابة الصحيحة مش مظبوط');
  }
  return {
    errors, imageBytes: image.bytes || 0,
    question: {
      id: idOk(q.id) ? String(q.id) : 'q' + (index + 1),
      type, text, passage, image: image.value || '',
      options, correct, correctAny,
      explanation: str(q.explanation || q.e, 6000),
      modelAnswer: type === 'essay' ? str(q.modelAnswer || q.explanation || q.e, 6000) : '',
      points: int(q.points, 1, 1, 100),
    },
  };
}

function normalizeExam(raw, opts) {
  opts = opts || {};
  const e = raw && typeof raw === 'object' ? raw : {};
  const errors = [];
  const title = str(e.title, 160);
  if (!title) errors.push('عنوان الامتحان مطلوب');
  const startsAt = Number.isFinite(+e.startsAt) && +e.startsAt > 0 ? Math.trunc(+e.startsAt) : 0;
  const endsAt = Number.isFinite(+e.endsAt) && +e.endsAt > 0 ? Math.trunc(+e.endsAt) : 0;
  if (endsAt && startsAt && endsAt <= startsAt) errors.push('معاد نهاية الامتحان لازم يكون بعد البداية');
  const rawQuestions = Array.isArray(e.questions) ? e.questions : [];
  if (rawQuestions.length > MAX_QUESTIONS) errors.push('أقصى عدد أسئلة ' + MAX_QUESTIONS);
  const questions = [];
  let imageBytes = 0;
  rawQuestions.slice(0, MAX_QUESTIONS).forEach((q, i) => {
    const n = normalizeQuestion(q, i);
    errors.push(...n.errors);
    imageBytes += n.imageBytes;
    questions.push(n.question);
  });
  if (imageBytes > MAX_TOTAL_IMAGE_BYTES)
    errors.push('صور الامتحان كلها أكبر من 6MB — صغّر الصور أو انشرها كملفات داخل المنصة');
  const seen = new Set();
  for (const q of questions) {
    if (seen.has(q.id)) q.id = q.id + '-' + crypto.randomBytes(3).toString('hex');
    seen.add(q.id);
  }
  const status = STATUSES.includes(e.status) ? e.status : 'draft';
  if ((status === 'scheduled' || status === 'published') && !questions.length && !opts.allowEmpty)
    errors.push('الامتحان المنشور/المجدول محتاج سؤال واحد على الأقل');
  if (status === 'scheduled' && !startsAt) errors.push('الامتحان المجدول محتاج معاد بداية');
  const exam = {
    id: idOk(e.id) ? String(e.id) : '',
    title,
    subject: str(e.subject, 100),
    track: TRACKS.includes(e.track) ? e.track : 'all',
    description: str(e.description, 2000),
    status,
    startsAt, endsAt,
    durationMinutes: int(e.durationMinutes, 30, 1, 600),
    attemptsAllowed: int(e.attemptsAllowed, 1, 1, 20),
    reentryAllowed: e.reentryAllowed === undefined || e.reentryAllowed === null ? null : int(e.reentryAllowed, 0, 0, 20),
    shuffleQuestions: bool(e.shuffleQuestions, false),
    shuffleOptions: bool(e.shuffleOptions, false),
    answerTiming: ANSWER_TIMINGS.includes(e.answerTiming) ? e.answerTiming : 'after-submit',
    notifyOnPublish: bool(e.notifyOnPublish, true),
    notifyReminder: bool(e.notifyReminder, true),
    notifyBot: bool(e.notifyBot, true),
    questions,
    source: e.source === 'seed' ? 'seed' : 'panel',
    seedVersion: int(e.seedVersion, 0, 0, 1000000000),
    localEditedAt: +e.localEditedAt || 0,
    createdAt: +e.createdAt || 0,
    updatedAt: +e.updatedAt || 0,
    publishedAt: +e.publishedAt || 0,
    closedAt: +e.closedAt || 0,
    resultsRevealedAt: +e.resultsRevealedAt || 0,
    certificatesIssuedAt: +e.certificatesIssuedAt || 0,
    resultsAnnouncedAt: +e.resultsAnnouncedAt || 0,
    firstCertAnnouncedAt: +e.firstCertAnnouncedAt || 0,
    firstCertPending: !!e.firstCertPending,
    firstCertRetryAt: +e.firstCertRetryAt || 0,
    notifyMarks: (e.notifyMarks && typeof e.notifyMarks === 'object' && !Array.isArray(e.notifyMarks))
      ? e.notifyMarks : {},
  };
  return { exam, errors };
}

/* Effective student-facing phase. A scheduled exam becomes live at startsAt
   without needing a cron flip; a published exam with a future startsAt is
   upcoming; anything past endsAt (or manually closed) is finished. */
function phaseOf(exam, now) {
  now = now || Date.now();
  if (!exam || exam.status === 'draft') return 'draft';
  if (exam.status === 'closed') return 'finished';
  if (exam.endsAt && now >= exam.endsAt) return 'finished';
  if (exam.startsAt && now < exam.startsAt) return 'upcoming';
  return 'live';
}
function windowEnd(exam) {
  if (exam.endsAt) return exam.endsAt;
  if (exam.startsAt) return exam.startsAt + exam.durationMinutes * 60000;
  return 0; /* open-ended published exam: per-attempt duration still applies */
}

function shuffledIndexes(n, seedText) {
  const idx = Array.from({ length: n }, (_, i) => i);
  let seed = crypto.createHash('sha256').update(String(seedText)).digest();
  let pos = 0;
  const rand = (max) => {
    if (pos + 4 > seed.length) { seed = crypto.createHash('sha256').update(seed).digest(); pos = 0; }
    const v = seed.readUInt32BE(pos); pos += 4;
    return v % max;
  };
  for (let i = n - 1; i > 0; i--) { const j = rand(i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}
function attemptOrder(exam, attemptId) {
  const questionOrder = exam.shuffleQuestions
    ? shuffledIndexes(exam.questions.length, attemptId + ':q')
    : exam.questions.map((_, i) => i);
  const optionOrders = {};
  for (const qi of questionOrder) {
    const q = exam.questions[qi];
    optionOrders[q.id] = (exam.shuffleOptions && q.type === 'mcq')
      ? shuffledIndexes(q.options.length, attemptId + ':o:' + q.id)
      : q.options.map((_, i) => i);
  }
  return { questionOrder, optionOrders };
}

/* Sanitized questions for a student attempt: never correct/explanation. */
function studentQuestions(exam, attempt) {
  return attempt.questionOrder.map(qi => {
    const q = exam.questions[qi];
    const order = attempt.optionOrders[q.id] || q.options.map((_, i) => i);
    return {
      id: q.id, type: q.type, text: q.text, passage: q.passage, image: q.image,
      points: q.points,
      options: q.type === 'mcq' ? order.map(oi => q.options[oi]) : [],
    };
  });
}

/* answers: {questionId: chosenDisplayIndex | essayText}. Option display
   indexes are mapped back through the attempt's option order. */
function gradeAttempt(exam, attempt, answers) {
  answers = answers && typeof answers === 'object' ? answers : {};
  let score = 0, maxScore = 0, correctCount = 0, mcqCount = 0;
  const review = exam.questions.map(q => {
    maxScore += q.points;
    if (q.type === 'essay') {
      return { id: q.id, type: 'essay', text: q.text, passage: q.passage, image: q.image,
        points: q.points, essayAnswer: str(answers[q.id], 8000),
        modelAnswer: q.modelAnswer, explanation: q.explanation, ok: null };
    }
    mcqCount++;
    const order = attempt.optionOrders[q.id] || q.options.map((_, i) => i);
    const chosenDisplay = Number.isInteger(answers[q.id]) ? answers[q.id] : -1;
    const chosen = chosenDisplay >= 0 && chosenDisplay < order.length ? order[chosenDisplay] : -1;
    const ok = chosen === q.correct || (Array.isArray(q.correctAny) && q.correctAny.includes(chosen));
    if (ok) { score += q.points; correctCount++; }
    return { id: q.id, type: 'mcq', text: q.text, passage: q.passage, image: q.image,
      points: q.points, options: q.options, chosen, correct: q.correct, correctAny: q.correctAny || [], ok,
      explanation: q.explanation };
  });
  return { score, maxScore, correctCount, mcqCount,
    pct: maxScore ? Math.round(score / maxScore * 1000) / 10 : 0, review };
}

function resultsHidden(exam, now) {
  if (exam && +exam.resultsRevealedAt) return false;
  now = now || Date.now();
  const end = windowEnd(exam);
  return phaseOf(exam, now) !== 'finished' && !!end && now < end;
}
function answersVisible(exam, attempt, now) {
  if (!attempt || !attempt.submittedAt) return false;
  if (exam.answerTiming === 'never') return false;
  /* Anti second-account cheating: for a timed exam window, answers,
     explanations, grades and ranking stay hidden until the window closes,
     even if the exam was configured as after-submit. */
  if (resultsHidden(exam, now)) return false;
  if (+exam.resultsRevealedAt) return true;
  if (exam.answerTiming === 'after-submit') return true;
  if (exam.answerTiming === 'after-close') return phaseOf(exam, now) === 'finished';
  return false;
}

/* Import formats:
   1) JSON object (full exam) or JSON array of questions.
   2) Text lines: question | opt1 | opt2 | opt3 | opt4 | correct(1-based) | explanation
      Essay line: مقالي | question | model answer
      Blank lines and lines starting with # are ignored. */
function parseImport(text) {
  const raw = String(text || '').trim();
  if (!raw) return { errors: ['مفيش محتوى للاستيراد'] };
  if (raw.startsWith('{') || raw.startsWith('[')) {
    let data;
    try { data = JSON.parse(raw); } catch { return { errors: ['JSON مش سليم — راجع الأقواس والفواصل'] }; }
    if (Array.isArray(data)) return { questions: data };
    if (data && Array.isArray(data.questions)) return { exam: data, questions: data.questions };
    return { errors: ['JSON لازم يكون امتحان فيه questions أو قائمة أسئلة'] };
  }
  const questions = [], errors = [];
  raw.split(/\r?\n/).forEach((line, li) => {
    const t = line.trim();
    if (!t || t.startsWith('#')) return;
    const parts = t.split('|').map(x => x.trim());
    if (parts[0] === 'مقالي' || parts[0].toLowerCase() === 'essay') {
      if (!parts[1]) { errors.push('سطر ' + (li + 1) + ': سؤال مقالي من غير نص'); return; }
      questions.push({ type: 'essay', text: parts[1], modelAnswer: parts[2] || '' });
      return;
    }
    if (parts.length < 4) { errors.push('سطر ' + (li + 1) + ': الصيغة سؤال | اختيار | اختيار | رقم الصح'); return; }
    const correct1 = parseInt(parts[parts.length - 2], 10);
    const hasExpl = parts.length >= 5 && Number.isFinite(correct1);
    const options = hasExpl ? parts.slice(1, -2) : parts.slice(1, -1);
    const correct = hasExpl ? correct1 : parseInt(parts[parts.length - 1], 10);
    if (!Number.isFinite(correct)) { errors.push('سطر ' + (li + 1) + ': رقم الإجابة الصحيحة ناقص'); return; }
    questions.push({ type: 'mcq', text: parts[0], options,
      correct: correct - 1, explanation: hasExpl ? parts[parts.length - 1] : '' });
  });
  return { questions, errors };
}

function csvEscape(v) {
  const s = String(v == null ? '' : v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

module.exports = {
  TRACKS, STATUSES, ANSWER_TIMINGS, MAX_QUESTIONS, MAX_IMAGE_BYTES,
  normalizeExam, normalizeQuestion, phaseOf, windowEnd, attemptOrder,
  studentQuestions, gradeAttempt, answersVisible, resultsHidden, parseImport, csvEscape, idOk,
};
