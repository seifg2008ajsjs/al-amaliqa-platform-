'use strict';
/* QBank Quran memorization + religion questions core (pure logic).
   Quran text itself is fetched/cached by server.js from AlQuran Cloud
   (quran-uthmani edition); this module only carries metadata, the
   prescribed tracks, grading, plan math and religion-question
   validation/import so it can be unit-tested without the server. */

const SURAH_NAMES = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الإنفطار","المطففين","الإنشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
/* ayah counts per surah (Hafs) — total must be 6236 */
const AYAH_COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const OFFSETS = [];
{ let acc = 0; for (const c of AYAH_COUNTS) { OFFSETS.push(acc); acc += c; } }
const globalAyah = (surah, ayah) => OFFSETS[surah - 1] + ayah;
const ayahAudioUrl = (surah, ayah, edition) =>
  'https://cdn.islamic.network/quran/audio/128/' + (edition || 'ar.alafasy') + '/' + globalAyah(surah, ayah) + '.mp3';

/* Prescribed tracks (researched 2026-12-14, Thanaweya 2027):
   عام religion: Luqman 1-34 (tafsir 1-19), An-Nur 1-38 (tafsir 11-38).
   أزهر Quran: Al-Baqarah 106-286 new memorization split by term/month,
   plus separate review of previously memorized material. */
const TRACKS = {
  amma: { id: 'amma', system: 'عام', title: 'المقرر عليك — تالتة ثانوي عام',
    parts: [
      { surah: 31, from: 1, to: 34, label: 'سورة لقمان ١–٣٤', note: 'حفظ ١–٣٤، والتفسير والشرح ١–١٩' },
      { surah: 24, from: 1, to: 38, label: 'سورة النور ١–٣٨', note: 'حفظ وتلاوة ١–٣٨، والتفسير ١١–٣٨' },
    ] },
  azhar: { id: 'azhar', system: 'أزهر', title: 'المقرر عليك — تالتة ثانوي أزهر',
    parts: [
      { surah: 2, from: 106, to: 157, label: 'البقرة ١٠٦–١٥٧', note: 'الترم الأول — سبتمبر وأكتوبر' },
      { surah: 2, from: 158, to: 188, label: 'البقرة ١٥٨–١٨٨', note: 'الترم الأول — نوفمبر' },
      { surah: 2, from: 189, to: 218, label: 'البقرة ١٨٩–٢١٨', note: 'الترم الأول — ديسمبر' },
      { surah: 2, from: 219, to: 271, label: 'البقرة ٢١٩–٢٧١', note: 'الترم التاني — فبراير ومارس' },
      { surah: 2, from: 272, to: 286, label: 'البقرة ٢٧٢–٢٨٦', note: 'الترم التاني — أبريل' },
    ] },
};
const trackAyahs = (track) => track.parts.reduce((n, p) => n + (p.to - p.from + 1), 0);
function trackRefs(track) {
  const out = [];
  for (const p of track.parts) for (let a = p.from; a <= p.to; a++) out.push({ surah: p.surah, ayah: a });
  return out;
}
const rangeRefs = (surah, from, to) => {
  const out = [];
  for (let a = from; a <= to; a++) out.push({ surah, ayah: a });
  return out;
};
const refKey = (r) => r.surah + ':' + r.ayah;
/* All ayahs from one surah/ayah to another, across surahs — a review
   plan for everything already memorized, not a single surah only.
   Reversed endpoints are swapped into mushaf order. */
function rangeRefsAcross(fromSurah, fromAyah, toSurah, toAyah) {
  let a = { surah: fromSurah, ayah: fromAyah }, b = { surah: toSurah, ayah: toAyah };
  if (globalAyah(b.surah, b.ayah) < globalAyah(a.surah, a.ayah)) [a, b] = [b, a];
  const out = [];
  for (let surah = a.surah; surah <= b.surah; surah++) {
    const from = surah === a.surah ? a.ayah : 1;
    const to = surah === b.surah ? b.ayah : AYAH_COUNTS[surah - 1];
    for (let ayah = from; ayah <= to; ayah++) out.push({ surah, ayah });
  }
  return out;
}

/* ---------- Arabic normalization + recitation grading ---------- */
function normalizeAr(s) {
  return String(s || '')
    .replace(/\u0670/g, 'ا') /* superscript alef is a real alef: الكتٰب = الكتاب */
    .replace(/[\u064B-\u065F\u06D6-\u06ED\u0640]/g, '') /* diacritics, quranic marks, tatweel */
    .replace(/ءا/g, 'ا').replace(/ء/g, '') /* Uthmani ءا = آ, typed ايات must match */
    .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[^\u0621-\u064A\s]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
const wordsOf = (s) => { const n = normalizeAr(s); return n ? n.split(' ') : []; };
/* Word-level diff (LCS) between expected ayah text and typed recitation.
   Returns score %, per-word status for highlighting, weak words. */
function gradeRecitation(expectedText, typedText) {
  const exp = wordsOf(expectedText), got = wordsOf(typedText);
  const expRaw = String(expectedText || '').split(/\s+/)
    .filter(t => /[\u0621-\u064A]/.test(t)); /* drop standalone pause marks */
  const m = exp.length, n = got.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--)
    dp[i][j] = exp[i] === got[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const matched = new Set(); let i = 0, j = 0;
  while (i < m && j < n) {
    if (exp[i] === got[j]) { matched.add(i); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const words = exp.map((w, idx) => ({ word: expRaw[idx] || w, norm: w, ok: matched.has(idx) }));
  const score = m ? Math.round(matched.size / m * 100) : 0;
  return { score, passed: score >= 90, total: m, correct: matched.size,
    words, weakWords: words.filter(w => !w.ok).map(w => w.norm) };
}

/* ---------- plan math ---------- */
const dayKey = (t) => { const d = new Date(t); return d.getFullYear() + '-' +
  String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const addDays = (t, days) => { const d = new Date(t); d.setDate(d.getDate() + days); return d.getTime(); };
/* portion for a given plan day index (0-based), refs sliced evenly */
function portionForDay(refs, perDay, dayIndex) {
  const start = dayIndex * perDay;
  return refs.slice(start, start + perDay);
}
function planSchedule(totalAyahs, { days, perDay }) {
  let pd = parseInt(perDay, 10), dd = parseInt(days, 10);
  if (Number.isFinite(pd) && pd > 0) { pd = Math.min(100, pd); dd = Math.ceil(totalAyahs / pd); }
  else { dd = Math.min(365, Math.max(1, Number.isFinite(dd) ? dd : 30)); pd = Math.ceil(totalAyahs / dd); }
  return { perDay: pd, days: dd };
}

/* ---------- memorization-generated training questions ----------
   Deterministic from Quran text: complete-the-ayah, next-ayah,
   which-surah. Labelled تدريب حفظ — never curriculum religion bank. */
function trainingQuestions(ayahs, count, rand) {
  /* ayahs: [{surah, ayah, text}] consecutive; rand: () => [0,1) */
  const out = []; const pool = ayahs.filter(a => wordsOf(a.text).length >= 4);
  if (!pool.length) return out;
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const distractors = (correct, make) => {
    const set = new Set([correct]); let guard = 0;
    while (set.size < 4 && guard++ < 60) { const v = make(); if (v) set.add(v); }
    return [...set];
  };
  for (let k = 0; k < count; k++) {
    const a = pick(pool); const type = k % 3;
    if (type === 0) { /* complete the ayah */
      const raw = a.text.split(/\s+/).filter(Boolean);
      const cut = Math.max(2, Math.floor(raw.length / 2));
      const head = raw.slice(0, cut).join(' '), tail = raw.slice(cut).join(' ');
      const opts = distractors(tail, () => {
        const b = pick(pool); const br = b.text.split(/\s+/).filter(Boolean);
        return br.slice(Math.max(2, Math.floor(br.length / 2))).join(' ');
      });
      out.push({ type: 'complete', label: 'تدريب حفظ — أكمل الآية',
        question: 'أكمل: ﴿' + head + ' …﴾', options: shuffle(opts, rand), correctText: tail,
        surah: a.surah, ayah: a.ayah });
    } else if (type === 1) { /* next ayah */
      const idx = ayahs.findIndex(x => x.surah === a.surah && x.ayah === a.ayah);
      const next = ayahs[idx + 1];
      if (!next) { k--; continue; }
      const opts = distractors(next.text, () => pick(pool).text);
      out.push({ type: 'next', label: 'تدريب حفظ — الآية التالية',
        question: 'إيه الآية اللي بعد: ﴿' + a.text + '﴾؟', options: shuffle(opts, rand),
        correctText: next.text, surah: a.surah, ayah: a.ayah });
    } else { /* which surah */
      const correct = 'سورة ' + SURAH_NAMES[a.surah - 1];
      const opts = distractors(correct, () => 'سورة ' + SURAH_NAMES[Math.floor(rand() * 114)]);
      out.push({ type: 'surah', label: 'تدريب حفظ — من أي سورة؟',
        question: 'الآية دي من سورة إيه؟ ﴿' + a.text + '﴾', options: shuffle(opts, rand),
        correctText: correct, surah: a.surah, ayah: a.ayah });
    }
  }
  for (const q of out) q.correct = q.options.indexOf(q.correctText);
  return out;
}
function shuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- religion questions: validation + import ----------
   Canonical shape (files Seif sends get organized into this):
   { system:'عام'|'أزهر'|'الكل', subject, unit, lesson, surah (0-114),
     difficulty:'easy'|'med'|'hard', question, options[4], correct (0-3),
     explanation, source }
   Answer keys are preserved exactly as supplied — never "corrected". */
const RELIGION_SYSTEMS = ['عام', 'أزهر', 'الكل'];
function validateReligionQuestion(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { error: 'مش كائن سؤال' };
  const q = {
    system: RELIGION_SYSTEMS.includes(raw.system) ? raw.system : '',
    subject: String(raw.subject || '').slice(0, 80).trim(),
    unit: String(raw.unit || '').slice(0, 120).trim(),
    lesson: String(raw.lesson || '').slice(0, 160).trim(),
    surah: parseInt(raw.surah, 10) || 0,
    difficulty: ['easy', 'med', 'hard'].includes(raw.difficulty) ? raw.difficulty : 'med',
    question: String(raw.question || raw.q || '').slice(0, 2000).trim(),
    options: (Array.isArray(raw.options) ? raw.options : Array.isArray(raw.o) ? raw.o : [])
      .map(o => String(o ?? '').slice(0, 500).trim()),
    correct: parseInt(raw.correct ?? raw.c, 10),
    explanation: String(raw.explanation || raw.e || '').slice(0, 3000).trim(),
    source: String(raw.source || '').slice(0, 200).trim(),
    sourceType: ['past','practice'].includes(raw.sourceType) ? raw.sourceType : (/امتحان|دور (أول|ثان)|20\d\d/.test(String(raw.source||'')) ? 'past' : 'practice'),
  };
  if (!q.system) return { error: 'النظام لازم يكون عام أو أزهر أو الكل' };
  if (!q.subject) return { error: 'المادة ناقصة' };
  if (!q.question) return { error: 'نص السؤال ناقص' };
  if (q.options.length !== 4 || q.options.some(o => !o)) return { error: 'لازم ٤ اختيارات مليانة' };
  if (new Set(q.options.map(o => normalizeAr(o) + '|' + o.replace(/[^0-9A-Za-z]/g, ''))).size !== 4) return { error: 'في اختيارات مكررة' };
  if (!(q.correct >= 0 && q.correct <= 3)) return { error: 'رقم الإجابة الصحيحة لازم 0-3' };
  if (q.surah < 0 || q.surah > 114) return { error: 'رقم السورة لازم 0-114' };
  return { question: q };
}
const religionDupKey = (q) => q.system + '|' + normalizeAr(q.subject) + '|' + normalizeAr(q.question);
/* Import formats:
   1) JSON array of canonical objects.
   2) Pipe lines: النظام | المادة | الوحدة | الدرس | السورة | الصعوبة | السؤال | اختيار1..4 | رقم الصح (1-4) | الشرح
      (unit/lesson/surah/difficulty may be empty; surah = number or name) */
function parseReligionImport(text) {
  const src = String(text || '').trim();
  if (!src) return { questions: [], errors: [{ index: 0, error: 'النص فاضي' }] };
  let raws = null;
  if (src.startsWith('[') || src.startsWith('{')) {
    try { const d = JSON.parse(src); raws = Array.isArray(d) ? d : (Array.isArray(d.questions) ? d.questions : null); }
    catch { return { questions: [], errors: [{ index: 0, error: 'JSON مش سليم' }] }; }
    if (!raws) return { questions: [], errors: [{ index: 0, error: 'JSON لازم يكون Array أو {questions:[...]}' }] };
  } else {
    raws = src.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(line => {
      const f = line.split('|').map(x => x.trim());
      if (f.length < 11) return { __error: 'السطر ناقص خانات (المفروض ١٢ خانة مفصولة بـ |)' };
      const surahName = f[4].replace(/^سورة\s*/, '');
      const surah = /^\d+$/.test(f[4]) ? parseInt(f[4], 10)
        : (SURAH_NAMES.indexOf(surahName) + 1 || 0);
      const diff = { 'سهل': 'easy', 'متوسط': 'med', 'صعب': 'hard' }[f[5]] || f[5] || 'med';
      return { system: f[0], subject: f[1], unit: f[2], lesson: f[3], surah,
        difficulty: diff, question: f[6], options: [f[7], f[8], f[9], f[10]],
        correct: parseInt(f[11], 10) - 1, explanation: f[12] || '' };
    });
  }
  const questions = [], errors = [];
  raws.forEach((raw, i) => {
    if (raw && raw.__error) { errors.push({ index: i + 1, error: raw.__error }); return; }
    const v = validateReligionQuestion(raw);
    if (v.error) errors.push({ index: i + 1, error: v.error });
    else questions.push(v.question);
  });
  return { questions, errors };
}

module.exports = { SURAH_NAMES, AYAH_COUNTS, OFFSETS, globalAyah, ayahAudioUrl,
  TRACKS, trackAyahs, trackRefs, rangeRefs, rangeRefsAcross, refKey, normalizeAr, wordsOf,
  gradeRecitation, dayKey, addDays, portionForDay, planSchedule,
  trainingQuestions, RELIGION_SYSTEMS, validateReligionQuestion,
  religionDupKey, parseReligionImport };
