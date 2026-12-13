'use strict';
/* QBank — Altare deploy. Zero external dependencies: http/fs/zlib/crypto/path only.
   Data contract (prepared separately, read-only here):
     data/bank-index.json, data/bank/<code>.json.gz.b64,
     data/books-index.json, data/books.json.gz.b64,
     data/models.json, data/summaries/index.json, data/summaries/<code>.json,
     public/logo.b64.txt
   Env: PORT, GEMINI_API_KEY (+GEMINI_MODEL), MODEL_API_KEY
        (+MODEL_API_BASE OpenAI-compatible base URL, default https://api.meta.ai/v1,
          +MODEL_API_MODEL), ADMIN_PIN, ADMIN_TELEGRAM_ID (optional owner
        allowlist), BOT_TOKEN (optional, verifies Telegram initData).
   No secrets in code. Missing data => zeros/empty, never crash. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const DATA = path.join(ROOT, 'data');
const VERSION = 'qbank-altare-20261213e-challenge-live';
const CH = require('./challenge-core');
const BOOKS_TELEGRAM_MAX_MB = Number(process.env.BOOKS_TELEGRAM_MAX_MB) || 49;
const PORT = parseInt(process.env.PORT, 10) || 3000;

/* code: [Arabic name, group, stage/branch] */
const SUBJECTS = {
  arabic: ['لغة عربية', 'عام', 'ثانوية عامة — مشترك'],
  eng: ['لغة إنجليزية', 'عام', 'ثانوية عامة — مشترك'],
  french: ['لغة فرنسية', 'لغات', 'ثانوية عامة — لغة ثانية'],
  german: ['لغة ألمانية', 'لغات', 'ثانوية عامة — لغة ثانية'],
  phys: ['فيزياء', 'عام', 'ثانوية عامة — علمي'],
  chem: ['كيمياء', 'عام', 'ثانوية عامة — علمي'],
  bio: ['أحياء', 'عام', 'ثانوية عامة — علمي علوم'],
  geology: ['جيولوجيا وعلوم بيئة', 'عام', 'ثانوية عامة — علمي علوم'],
  math_gen: ['رياضيات', 'عام', 'ثانوية عامة — علمي رياضة وأدبي'],
  hist: ['تاريخ', 'عام', 'ثانوية عامة — أدبي'],
  geo: ['جغرافيا', 'عام', 'ثانوية عامة — أدبي'],
  stat_lit: ['إحصاء', 'عام', 'ثانوية عامة — أدبي'],
  az_quran: ['قرآن كريم', 'أزهر شرعي', 'أزهر — شرعي'],
  az_tafseer: ['تفسير', 'أزهر شرعي', 'أزهر — شرعي'],
  az_hadith: ['حديث', 'أزهر شرعي', 'أزهر — شرعي'],
  az_tawheed: ['توحيد', 'أزهر شرعي', 'أزهر — شرعي'],
  az_fiqh_hanafi: ['فقه حنفي', 'أزهر شرعي', 'أزهر — شرعي'],
  az_fiqh_shafii: ['فقه شافعي', 'أزهر شرعي', 'أزهر — شرعي'],
  az_fiqh_maliki: ['فقه مالكي', 'أزهر شرعي', 'أزهر — شرعي'],
  az_mawareeth: ['مواريث', 'أزهر شرعي', 'أزهر — شرعي'],
  az_logic: ['منطق', 'أزهر شرعي', 'أزهر — شرعي'],
  az_nahw: ['نحو', 'أزهر عربي', 'أزهر — عربي'],
  az_sarf: ['صرف', 'أزهر عربي', 'أزهر — عربي'],
  az_balagha: ['بلاغة', 'أزهر عربي', 'أزهر — عربي'],
  az_adab: ['أدب ونصوص', 'أزهر عربي', 'أزهر — عربي'],
  az_glimpse: ['القصة Glimpse', 'لغات', 'أزهر — لغة إنجليزية'],
};
const GROUPS = ['عام', 'لغات', 'أزهر شرعي', 'أزهر عربي'];

/* ---------- safe file helpers ---------- */
function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; }
}
function readGzB64(file) {
  try {
    const b64 = fs.readFileSync(file, 'utf8').trim();
    return JSON.parse(zlib.gunzipSync(Buffer.from(b64, 'base64')).toString('utf8'));
  } catch { return null; }
}
const safeCode = (s) => /^[a-z0-9_]{1,40}$/.test(String(s || '')) ? String(s) : null;

/* cached indexes (retry while missing, so late-arriving data is picked up) */
const cache = { bankIndex: null, booksIndex: null, books: null, models: null, summariesIndex: null };
function bankIndex() {
  if (!cache.bankIndex) cache.bankIndex = readJSON(path.join(DATA, 'bank-index.json'));
  return cache.bankIndex || { total: 0, subjects: {} };
}
function booksIndex() {
  if (!cache.booksIndex) cache.booksIndex = readJSON(path.join(DATA, 'books-index.json'));
  return cache.booksIndex || { total: 0, subjects: {}, categories: {}, systems: {} };
}
function summariesIndex() {
  if (!cache.summariesIndex) cache.summariesIndex = readJSON(path.join(DATA, 'summaries', 'index.json'));
  return cache.summariesIndex || { total: 0, groups: [] };
}

/* bank shards: LRU, max 2 subjects in memory */
const shards = new Map();
function shard(code) {
  if (shards.has(code)) { const v = shards.get(code); shards.delete(code); shards.set(code, v); return v; }
  const arr = readGzB64(path.join(DATA, 'bank', code + '.json.gz.b64'));
  const val = Array.isArray(arr) ? arr : [];
  shards.set(code, val);
  while (shards.size > 2) shards.delete(shards.keys().next().value);
  return val;
}
function pickQuestions(code, { path: p, difficulty, count }) {
  let pool = shard(code);
  if (p) pool = pool.filter(q => String(q.p) === String(p) || String(q.p).startsWith(String(p) + '.'));
  if (difficulty) pool = pool.filter(q => q.d === difficulty);
  pool = pool.slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, count);
}
const fullQ = (q) => ({ p: q.p, d: q.d, t: q.t || 'mcq', q: q.q, o: q.o, c: q.c, e: q.e || '' });

/* books catalog: decoded once, lazily */
function booksCatalog() {
  if (!cache.books) {
    const arr = readGzB64(path.join(DATA, 'books.json.gz.b64'));
    cache.books = Array.isArray(arr) ? arr : [];
    for (const b of cache.books) b._n = normAr(b.t || '');
  }
  return cache.books;
}
function normAr(s) {
  return String(s).toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')           // tashkeel + tatweel
    .replace(/[إأآا]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
}

/* ---------- models: tolerant normalisation ----------
   Canonical: {models:[{id,title,questions:[{q,o,c,e}],passages:[{title,text,before}]}]}
   Accepts alternative field names (question/options/answer/explanation,
   passage/text/body, before/questionIndex/at, etc.) and bare arrays. */
function normQuestion(q) {
  if (!q || typeof q !== 'object') return null;
  const text = q.q ?? q.question ?? q.question_text ?? q.text ?? '';
  let opts = q.o ?? q.options ?? q.choices ?? [];
  if (opts && !Array.isArray(opts) && typeof opts === 'object') opts = Object.values(opts);
  let c = q.c ?? q.correct_index ?? q.correct ?? q.answer_index ?? q.answer;
  if (typeof c === 'string') { const i = 'abcdأبجد'.indexOf(c.trim().toLowerCase()); c = i >= 0 ? i % 4 : parseInt(c, 10); }
  return { q: String(text), o: (opts || []).map(String), c: Number.isInteger(c) ? c : null,
           e: String(q.e ?? q.explanation ?? q.solution ?? ''),
           lesson: q.lesson || null, hasFigure: !!(q.has_figure ?? q.hasFigure), figure: q.figure || q.fig || null,
           chapter: q.chapter || null, lessonPath: q.lesson_path || null,
           lessonName: q.lesson_name || null, note: q.note || null,
           passage: q.passage ?? q.passage_text ?? q.passageText ?? null };
}
function models() {
  if (cache.models) return cache.models;
  /* models may be sharded models.partN.json (upload batch limits); shards win */
  let raw = null;
  const shardModels = [];
  for (let n = 1; ; n++) {
    const part = readJSON(path.join(DATA, 'models.part' + n + '.json'));
    if (!part) break;
    shardModels.push(...(Array.isArray(part) ? part : (part.models || [])));
  }
  if (shardModels.length) raw = { models: shardModels };
  else raw = readJSON(path.join(DATA, 'models.json'));
  if (!raw) return { models: [] };
  const list = Array.isArray(raw) ? raw : (raw.models || raw.data || raw.items || []);
  const out = list.map((m, mi) => {
    const qs = (m.questions || m.items || m.qs || []).map(normQuestion).filter(Boolean);
    /* actual contract: passages:[{before_question_index (0-based),
       question_range [1-based], title, kind, text}] */
    let passages = (m.passages || m.texts || m.readings || []).map((ps, pi) => {
      const before = ps.before_question_index ?? ps.before ?? ps.questionIndex ?? ps.at ?? ps.start;
      return {
        title: String(ps.title ?? ps.name ?? ('قطعة ' + (pi + 1))),
        kind: ps.kind || null,
        range: Array.isArray(ps.question_range) ? ps.question_range : null,
        text: String(ps.text ?? ps.body ?? ps.content ?? ps.passage ?? ''),
        before: Number.isInteger(before) ? before : 0,
      };
    }).filter(ps => ps.text);
    /* inline per-question passages become passages anchored at that question */
    qs.forEach((q, qi) => { if (q.passage) passages.push({ title: 'قطعة', text: String(q.passage), before: qi }); delete q.passage; });
    passages.sort((a, b) => a.before - b.before);
    return { id: String(m.id ?? m.slug ?? (mi + 1)), title: String(m.title ?? m.name ?? ('نموذج ' + (mi + 1))),
             modelNo: m.model_no ?? null, subject: m.subject || 'arabic',
             subjectName: m.subject_name || null, branch: m.branch || null,
             durationMinutes: m.durationMinutes || m.duration || 180,
             locked: !!m.locked, lockNote: m.lock_note || null, note: m.note || null,
             essays: Array.isArray(m.essays) ? m.essays : [],
             questions: qs, passages };
  });
  cache.models = { models: out };
  return cache.models;
}

/* ---------- runtime state (duels / activity / bans) ---------- */
const RUNTIME_FILE = path.join(ROOT, 'data-runtime.json');
let runtime = { duels: {}, activity: [], bans: {}, users: {}, queue: [], pomoGroups: {}, challenges: {}, challengeHistory: [], challengeCooldowns: {} };
try { const r = readJSON(RUNTIME_FILE); if (r && typeof r === 'object') runtime = { duels: r.duels || {}, activity: r.activity || [], bans: r.bans || {}, users: r.users || {}, queue: r.queue || [], pomoGroups: r.pomoGroups || {}, challenges: r.challenges || {}, challengeHistory: r.challengeHistory || [], challengeCooldowns: r.challengeCooldowns || {} }; } catch {}
let saveTimer = null;
function saveRuntime() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { try { fs.writeFileSync(RUNTIME_FILE, JSON.stringify(runtime)); } catch {} }, 300);
}

/* ---------- http plumbing ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp' };
function send(res, status, body, type, extraHeaders) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(String(body));
  res.writeHead(status, Object.assign({
    'Content-Type': type || 'application/json; charset=utf-8',
    'Content-Length': buf.length,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'no-store',
    'X-Permitted-Cross-Domain-Policies': 'none',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' https://telegram.org; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://t.me; media-src 'self' https:; connect-src 'self' https://api.aladhan.com https://api.mp3quran.net; frame-ancestors 'self' https://web.telegram.org https://*.telegram.org; base-uri 'self'; form-action 'self'",
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-site',
    'X-DNS-Prefetch-Control': 'off',
  }, extraHeaders || {}));
  res.end(buf);
}
const json = (res, status, obj) => send(res, status, JSON.stringify(obj));
function readBody(req, maxBytes) {
  const limit = maxBytes || 65536;
  return new Promise((resolve) => {
    let size = 0; const chunks = [];
    req.on('data', (ch) => { size += ch.length; if (size > limit) { req.destroy(); resolve(null); } else chunks.push(ch); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch { resolve(null); } });
    req.on('error', () => resolve(null));
  });
}
const clampInt = (v, def, min, max) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def; };
const cleanName = (v) => String(v || 'طالب').slice(0, 60).trim() || 'طالب';

/* ---------- rate limiting (in-memory, per IP, fixed window) ---------- */
const rateBuckets = new Map();
const adminFails = new Map();
function clientIp(req) {
  const xff = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xff || req.socket.remoteAddress || 'unknown';
}
/* returns true when the request was blocked (429 already sent) */
function rateLimited(req, res, bucket, limit, keyOverride) {
  const now = Date.now();
  if (rateBuckets.size > 10000) for (const [k, v] of rateBuckets) if (v.reset <= now) rateBuckets.delete(k);
  const key = (keyOverride || clientIp(req)) + ':' + bucket;
  let b = rateBuckets.get(key);
  if (!b || b.reset <= now) { b = { count: 0, reset: now + 60000 }; rateBuckets.set(key, b); }
  b.count++;
  if (b.count > limit) {
    json(res, 429, { error: 'طلبات كثيرة جداً، استنى دقيقة وحاول تاني' });
    return true;
  }
  return false;
}

/* ---------- teacher ---------- */
const TEACHER_SYSTEM = 'أنت مدرس ذكي لطلاب الثانوية العامة والأزهرية 2027 في مصر. اشرح بالعربية البسيطة خطوة بخطوة، ' +
  'بأمثلة قصيرة، والتزم بمنهج تالتة ثانوي (عام وأزهر). لو السؤال خارج المنهج نبّه بلطف وارجع للمنهج. ' +
  'لا تخترع معلومات؛ لو مش متأكد قول كده. اكتب المعادلات بصيغة نصية واضحة بدون LaTeX.';
async function teacherReply(message) {
  if (process.env.GEMINI_API_KEY) {
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(model) + ':generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: TEACHER_SYSTEM }] },
        contents: [{ role: 'user', parts: [{ text: message }] }] }),
      signal: AbortSignal.timeout(60000),
    });
    if (!r.ok) throw new Error('teacher upstream ' + r.status);
    const d = await r.json();
    const text = d?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
    if (!text) throw new Error('teacher empty');
    return text;
  }
  if (process.env.MODEL_API_KEY) {
    /* Meta Model API — OpenAI-compatible chat completions.
       Set MODEL_API_BASE to the provider base URL if the default differs,
       and MODEL_API_MODEL to the deployed model name. */
    const base = (process.env.MODEL_API_BASE || 'https://api.meta.ai/v1').replace(/\/$/, '');
    const r = await fetch(base + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + process.env.MODEL_API_KEY },
      body: JSON.stringify({ model: process.env.MODEL_API_MODEL || 'muse-spark-1.3',
        messages: [{ role: 'system', content: TEACHER_SYSTEM }, { role: 'user', content: message }] }),
      signal: AbortSignal.timeout(60000),
    });
    if (!r.ok) throw new Error('teacher upstream ' + r.status);
    const d = await r.json();
    const text = d?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error('teacher empty');
    return text;
  }
  return null;
}
const teacherKind = () => process.env.GEMINI_API_KEY ? 'gemini' : (process.env.MODEL_API_KEY ? 'model' : 'none');

/* ---------- duels ---------- */
function duelView(d) {
  const finished = d.players.length >= 2 && d.players.every(p => Array.isArray(p.answers));
  const view = { code: d.code, subject: d.subject, count: d.questions.length,
    timer: d.timer || { totalSec: 0, perQuestionSec: 0 },
    status: finished ? 'finished' : (d.players.length < 2 ? 'waiting' : 'playing'),
    players: d.players.map(p => ({ name: p.name, answered: Array.isArray(p.answers),
      photo: (p.id && runtime.users[p.id] && runtime.users[p.id].photo) || '',
      score: finished ? p.score : null })),
    questions: d.questions.map(q => finished ? fullQ(q) : { p: q.p, d: q.d, q: q.q, o: q.o }) };
  if (finished) view.answers = d.players.map(p => ({ name: p.name, answers: p.answers, score: p.score, photo: (p.id && runtime.users[p.id] && runtime.users[p.id].photo) || '' }));
  return view;
}


/* ---------- users / sessions / presence ---------- */
const cairoHour = () => new Date(Date.now() + 2*3600*1000).getUTCHours();
const cairoDay = () => new Date(Date.now() + 2*3600*1000).toISOString().slice(0,10);
function verifyInitData(initData) {
  if (!initData || !process.env.BOT_TOKEN) return null;
  try {
    const params = new URLSearchParams(initData);
    const hash = params.get('hash'); if (!hash) return null;
    params.delete('hash');
    const pairs = [...params.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>k+'='+v).join('\n');
    const secret = crypto.createHmac('sha256','WebAppData').update(process.env.BOT_TOKEN).digest();
    const calc = crypto.createHmac('sha256',secret).update(pairs).digest('hex');
    const a=Buffer.from(calc), b=Buffer.from(hash);
    if (a.length!==b.length || !crypto.timingSafeEqual(a,b)) return null;
    const user = JSON.parse(params.get('user') || '{}');
    const authDate = parseInt(params.get('auth_date') || '0', 10) || 0;
    return { id: String(user.id||''), username: user.username||'',
      name: [user.first_name,user.last_name].filter(Boolean).join(' ') || user.username || '',
      photo: /^https:\/\/t\.me\//.test(String(user.photo_url || '')) ? String(user.photo_url) : '',
      authDate };
  } catch { return null; }
}
function touchUser(id, name, username, verified, tgPhoto) {
  const key = String(id || '').slice(0,64); if (!key) return null;
  const now = Date.now();
  let u = runtime.users[key];
  if (!u) u = runtime.users[key] = { id:key, name:cleanName(name), username:String(username||'').slice(0,64),
    firstSeen:now, lastSeen:now, logins:0, exams:0, points:0, pomoPoints:0, studyMinutes:0, cycles:0,
    streak:0, longestStreak:0, lastActiveDay:'', freezes:0, xpBoostUntil:0, titles:[], activeTitle:'',
    bio:'', branch:'', track:'', photo:'', scoreSum:0, scoreCount:0,
    verified:!!verified, banned:false };
  if (u.bio === undefined) u.bio = '';
  if (u.branch === undefined) u.branch = '';
  if (u.track === undefined) u.track = '';
  if (u.photo === undefined) u.photo = '';
  if (u.scoreSum === undefined) u.scoreSum = 0;
  if (u.scoreCount === undefined) u.scoreCount = 0;
  if (!u.pubId) u.pubId = newPubId();
  if (u.displayName === undefined) u.displayName = '';
  if (u.tgPhoto === undefined) u.tgPhoto = '';
  if (!u.challengeStats) u.challengeStats = { wins: 0, losses: 0, draws: 0 };
  if (tgPhoto && /^https:\/\/t\.me\//.test(String(tgPhoto))) u.tgPhoto = String(tgPhoto).slice(0, 300);
  /* display name chosen by the student wins; heartbeat never overwrites it */
  if (u.displayName) u.name = u.displayName;
  else if (name) u.name = cleanName(name);
  if (username) u.username = String(username).slice(0,64);
  if (verified) u.verified = true;
  u.lastSeen = now; u.banned = !!runtime.bans[key];
  return u;
}
function onlineCount() { const t=Date.now()-75000; return Object.values(runtime.users).filter(u=>u.lastSeen>t).length; }
const avgScoreOf = (u) => (u && u.scoreCount > 0) ? Math.round((u.scoreSum / u.scoreCount) * 10) / 10 : 0;
function sanitizeMeta(meta) {
  if (!meta || typeof meta !== 'object') return undefined;
  const out = {};
  if (meta.subject !== undefined) out.subject = String(meta.subject).slice(0, 40);
  if (meta.total !== undefined) out.total = String(meta.total).slice(0, 20);
  if (meta.detail !== undefined) out.detail = String(meta.detail).slice(0, 120);
  return Object.keys(out).length ? out : undefined;
}
function logEvent({ id, name, username, action, score, meta }) {
  const act = /^[a-z]+(:[\w.-]+)?$/.test(String(action || '')) ? String(action).slice(0, 60) : 'other';
  const ev = { tg_id: String(id || '').slice(0, 64), id: String(id || '').slice(0, 64),
    name: cleanName(name), username: String(username || '').slice(0, 64),
    action: act, score: (score !== null && score !== undefined && Number.isFinite(+score)) ? +score : null,
    at: Date.now() };
  const m = sanitizeMeta(meta); if (m) ev.meta = m;
  runtime.activity.push(ev);
  if (runtime.activity.length > 8000) runtime.activity = runtime.activity.slice(-8000);
  saveRuntime();
  return ev;
}
const SHOP = { freeze:{name:'درع الستريك',price:15}, boost:{name:'مضاعف النقاط 2x (24 ساعة)',price:25},
  beast:{name:'وحش المذاكرة',price:20}, genius:{name:'عبقري الدفعة',price:30},
  nerd:{name:'دحيح رسمي',price:35}, rocket:{name:'صاروخ الإنجاز',price:40}, legend:{name:'أسطورة التركيز',price:50} };
function updateStreak(u) {
  const today = cairoDay(); if (u.lastActiveDay === today) return;
  const diff = u.lastActiveDay ? Math.round((Date.parse(today)-Date.parse(u.lastActiveDay))/86400000) : 99;
  if (diff===1) u.streak++;
  else if (diff===2 && u.freezes>0 && u.streak>0) { u.freezes--; u.streak++; }
  else u.streak = 1;
  u.longestStreak = Math.max(u.longestStreak||0, u.streak);
  u.lastActiveDay = today;
}
let lessonsCache = null;
function lessonsData() { if (!lessonsCache) lessonsCache = readJSON(path.join(DATA,'lessons.json')) || {subjects:{}}; return lessonsCache; }


/* ---------- model questions by chapter/lesson ----------
   Classification lives on each question in models.json (chapter,
   lesson_path, lesson_name; nulls = honestly unclassified).
   Locked models (missing answer key) are excluded everywhere here. */
const FIG_PREFIX = { phys: '', math_pure: 'mathpure-', math_applied: 'mathapplied-',
  bio: 'bio-', geo: 'geo-', stat_lit: 'stat-', hist: 'hist-', chem: 'chem-' };
function fillModelFigs(m) {
  const prefix = FIG_PREFIX[m.subject];
  if (prefix === undefined) return m;
  const figs = readJSON(path.join(DATA, 'model-figs-' + prefix + m.modelNo + '.json')) || {};
  const fill = (x) => x.figure && x.figure.startsWith('fig:')
    ? { ...x, figure: figs[x.figure.slice(4)] || null } : x;
  return { ...m, questions: m.questions.map(fill), essays: (m.essays || []).map(fill) };
}
function modelLessonIndex(subject) {
  const code = (subject === 'math_pure' || subject === 'math_applied') ? 'math_gen' : subject;
  const branchPrefix = subject === 'math_pure' ? '1.' : (subject === 'math_applied' ? '2.' : null);
  const chapters = ((lessonsData().subjects[code] || {}).chapters || [])
    .map(ch => ({ name: ch.name, count: 0, chapterOnly: 0,
      lessons: (ch.lessons || [])
        .filter(l => !branchPrefix || String(l.path).startsWith(branchPrefix))
        .map(l => ({ path: l.path, name: l.name, count: 0 })) }))
    .filter(ch => ch.lessons.length);
  const byPath = {}, byChapter = {};
  for (const ch of chapters) { byChapter[ch.name] = ch; for (const l of ch.lessons) byPath[l.path] = l; }
  let unclassified = 0, total = 0;
  for (const m of models().models) {
    if (m.subject !== subject || m.locked) continue;
    for (const qq of m.questions) {
      total++;
      if (qq.lessonPath && byPath[qq.lessonPath]) {
        byPath[qq.lessonPath].count++;
        if (byChapter[qq.chapter]) byChapter[qq.chapter].count++;
      } else if (qq.chapter && byChapter[qq.chapter]) {
        byChapter[qq.chapter].count++; byChapter[qq.chapter].chapterOnly++;
      } else unclassified++;
    }
  }
  return { subject, total, unclassified,
    chapters: chapters.filter(ch => ch.count > 0)
      .map(ch => ({ ...ch, lessons: ch.lessons.filter(l => l.count > 0) })) };
}
function modelQuestionsByLesson(subject, { chapter, lessonPath, unclassified, chapterOnly }) {
  const out = [];
  for (const m of models().models) {
    if (m.subject !== subject || m.locked) continue;
    const filled = fillModelFigs(m);
    filled.questions.forEach((qq, qi) => {
      let ok = false;
      if (unclassified) ok = !qq.lessonPath && !qq.chapter;
      else if (chapterOnly) ok = !qq.lessonPath && qq.chapter === chapter;
      else if (lessonPath) ok = qq.lessonPath === lessonPath;
      else if (chapter) ok = qq.chapter === chapter;
      if (!ok) return;
      let passage = null;
      for (const p of (filled.passages || [])) if (p.before <= qi) passage = p;
      const inRange = passage && (!passage.range || (qi + 1 >= passage.range[0] && qi + 1 <= passage.range[1]));
      out.push({ q: qq.q, o: qq.o, c: qq.c, e: qq.e, figure: qq.figure || null,
        chapter: qq.chapter, lessonName: qq.lessonName, note: qq.note || null,
        modelTitle: m.title, modelNo: m.modelNo,
        passage: inRange ? { title: passage.title, text: passage.text } : null });
    });
  }
  return out;
}
const clampTimer = (v, max) => { const n = parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? Math.min(max, n) : 0; };


/* ---------- challenge (1v1 live, NO points/betting/entry fee) ----------
   Identity: Telegram initData verified server-side when BOT_TOKEN is set;
   session token issued by /api/session. Public views: name+photo ONLY
   (pubId is an opaque handle). Username/ID: developer dashboard only. */
const SESSION_SECRET = process.env.SESSION_SECRET || process.env.BOT_TOKEN ||
  crypto.randomBytes(32).toString('hex');
function newPubId() {
  let id;
  do { id = 'p' + crypto.randomBytes(9).toString('base64url'); }
  while (Object.values(runtime.users).some(u => u.pubId === id));
  return id;
}
function ensurePub(u) { if (u && !u.pubId) u.pubId = newPubId(); return u; }
function publicPhoto(u) {
  if (!u) return '';
  if (u.photo) return '/api/avatar/' + ensurePub(u).pubId;
  return u.tgPhoto || '';
}
function issueSession(u) {
  ensurePub(u);
  const exp = Date.now() + 7 * 24 * 3600 * 1000;
  const payload = u.pubId + '.' + exp;
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return payload + '.' + sig;
}
function sessionUser(req) {
  const tok = String(req.headers['x-qbank-session'] || '');
  const parts = tok.split('.');
  if (parts.length !== 3) return null;
  const [pubId, exp, sig] = parts;
  if (!/^p[\w-]{8,24}$/.test(pubId) || !(+exp > Date.now())) return null;
  const expect = crypto.createHmac('sha256', SESSION_SECRET)
    .update(pubId + '.' + exp).digest('base64url');
  const a = Buffer.from(sig), b = Buffer.from(expect);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  return Object.values(runtime.users).find(u => u.pubId === pubId) || null;
}
const CH_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newChallengeCode() {
  let code;
  do { code = [...crypto.randomBytes(8)].map(b => CH_CODE_ALPHABET[b % CH_CODE_ALPHABET.length]).join(''); }
  while (runtime.challenges[code]);
  return code;
}
function lessonNameFor(subject, p) {
  if (!p) return null;
  for (const ch of ((lessonsData().subjects[subject] || {}).chapters || []))
    for (const l of (ch.lessons || [])) if (String(l.path) === String(p)) return l.name;
  return null;
}
function challengePlayer(u) {
  ensurePub(u);
  return { id: u.id, pubId: u.pubId, name: u.displayName || u.name || 'طالب',
    photo: publicPhoto(u), username: u.username || '' };
}
function finalizeChallenge(room) {
  if (!room || room._finalized) return;
  if (!['finished', 'cancelled', 'expired'].includes(room.status)) return;
  room._finalized = true;
  const entry = CH.historyEntry(room);
  runtime.challengeHistory.push(entry);
  if (runtime.challengeHistory.length > 3000)
    runtime.challengeHistory = runtime.challengeHistory.slice(-3000);
  if (room.status === 'finished') {
    for (const p of room.players) {
      const u = runtime.users[p.id]; if (!u) continue;
      if (!u.challengeStats) u.challengeStats = { wins: 0, losses: 0, draws: 0 };
      const oc = CH.outcomeFor(entry, p.id, p.pubId);
      if (oc === 'win') u.challengeStats.wins++;
      else if (oc === 'loss') u.challengeStats.losses++;
      else if (oc === 'draw') u.challengeStats.draws++;
    }
  }
  if ((room.finishReason === 'declined' || room.finishReason === 'expired') && room.targetPubId) {
    const target = Object.values(runtime.users).find(u => u.pubId === room.targetPubId);
    if (target) runtime.challengeCooldowns[room.hostId + '>' + target.id] = Date.now() + 5 * 60 * 1000;
  }
  for (const p of room.players)
    logEvent({ id: p.id, name: p.name, username: p.username || '',
      action: 'challenge:' + (room.status === 'finished' ? 'finish' : room.finishReason || room.status),
      meta: { subject: room.settings.subject, detail: room.code } });
  saveRuntime();
}
function tickChallenge(room, now) {
  if (!room) return room;
  CH.tick(room, now || Date.now());
  finalizeChallenge(room);
  return room;
}
function tickAllChallenges(now) {
  now = now || Date.now();
  for (const room of Object.values(runtime.challenges)) tickChallenge(room, now);
  const keys = Object.keys(runtime.challenges);
  if (keys.length > 1000) {
    keys.filter(k => ['finished','cancelled','expired'].includes(runtime.challenges[k].status))
      .sort((a, b) => (runtime.challenges[a].finishedAt || 0) - (runtime.challenges[b].finishedAt || 0))
      .slice(0, keys.length - 1000).forEach(k => delete runtime.challenges[k]);
  }
}
function challengeRoomView(room, now, viewerId, spectate) {
  const v = spectate ? CH.spectateView(room, now) : CH.roomView(room, now, viewerId);
  v.subjectName = (SUBJECTS[room.settings.subject] || [room.settings.subject])[0];
  v.lessonName = room.lessonName || null;
  v.inviteLink = 'https://t.me/QuestionBank_1bot/Quiz?startapp=c_' + room.code;
  const qs = room.questions || [];
  const strip = (q) => ({ q: q.q, o: q.o, p: q.p || null });
  if (room.status === 'playing' && qs[room.qIndex]) {
    v.question = strip(qs[room.qIndex]);
    if (v.revealing && v.reveal) v.reveal.explanation = qs[room.qIndex].e || '';
    if (spectate && !v.revealing) delete v.question; /* current question hidden from spectators */
  }
  if (spectate) {
    const upTo = v.revealedUpTo || 0;
    v.revealedQuestions = qs.slice(0, upTo).map((q, i) => ({ ...fullQ(q), qIndex: i,
      choices: room.players.map(p => ({ pubId: p.pubId, choice: p.answers[i] ?? null })) }));
  }
  if (room.status === 'finished' && !spectate) {
    v.reviewQuestions = qs.map(fullQ);
  }
  if (room.status === 'finished' && spectate) {
    v.revealedQuestions = qs.map((q, i) => ({ ...fullQ(q), qIndex: i,
      choices: room.players.map(p => ({ pubId: p.pubId, choice: p.answers[i] ?? null })) }));
  }
  return v;
}
function onlinePlayers(meUser, now) {
  tickAllChallenges(now);
  const busy = new Set(), waiting = new Set();
  for (const room of Object.values(runtime.challenges)) {
    if (room.status === 'playing') room.players.forEach(p => busy.add(p.id));
    else if (room.status === 'open' || room.status === 'ready')
      room.players.forEach(p => waiting.add(p.id));
  }
  return Object.values(runtime.users)
    .filter(u => u.lastSeen > now - 75000 && !runtime.bans[u.id] && (!meUser || u.id !== meUser.id))
    .sort((a, b) => (busy.has(a.id) - busy.has(b.id)) || (b.lastSeen - a.lastSeen))
    .slice(0, 50)
    .map(u => ({ pubId: ensurePub(u).pubId, name: u.displayName || u.name || 'طالب',
      photo: publicPhoto(u),
      status: busy.has(u.id) ? 'playing' : (waiting.has(u.id) ? 'waiting' : 'online') }));
}
function pendingInviteFor(u, now) {
  if (!u) return null;
  tickAllChallenges(now);
  const room = Object.values(runtime.challenges)
    .filter(r => r.status === 'open' && r.targetPubId === ensurePub(u).pubId)
    .sort((a, b) => b.createdAt - a.createdAt)[0];
  if (!room) return null;
  const host = room.players[0];
  return { code: room.code, host: { name: host.name, photo: host.photo },
    settings: room.settings, subjectName: (SUBJECTS[room.settings.subject] || [''])[0],
    lessonName: room.lessonName || null,
    expiresInSec: Math.max(0, Math.round((room.expiresAt - now) / 1000)) };
}
let lastChannelPostByUser = {};
async function announceChallenge(room, hostUser) {
  const channel = process.env.CHALLENGE_CHANNEL_ID;
  if (!channel || !process.env.BOT_TOKEN) return false; /* disabled until Seif configures it */
  const now = Date.now();
  if (lastChannelPostByUser[hostUser.id] && now - lastChannelPostByUser[hostUser.id] < 5 * 60 * 1000)
    return false;
  lastChannelPostByUser[hostUser.id] = now;
  const subjectName = (SUBJECTS[room.settings.subject] || [room.settings.subject])[0];
  const text = 'تحدي مفتوح في QBank — ' + (hostUser.displayName || hostUser.name || 'طالب') +
    ' بيتحدى أي حد في ' + subjectName + (room.lessonName ? ' (' + room.lessonName + ')' : '') +
    ' — ' + room.settings.count + ' أسئلة، ' + room.settings.perQuestionSec +
    ' ثانية للسؤال. الدعوة سارية 15 دقيقة.';
  try {
    const r = await fetch('https://api.telegram.org/bot' + process.env.BOT_TOKEN + '/sendMessage', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: channel, text,
        reply_markup: { inline_keyboard: [[
          { text: 'العب التحدي', url: 'https://t.me/QuestionBank_1bot/Quiz?startapp=c_' + room.code },
          { text: 'شاهد', url: 'https://t.me/QuestionBank_1bot/Quiz?startapp=s_' + room.code },
        ]] } }),
      signal: AbortSignal.timeout(10000),
    });
    const d = await r.json().catch(() => null);
    if (d && d.ok && d.result) { room.channelMessageId = d.result.message_id; saveRuntime(); return true; }
  } catch {}
  return false;
}

/* ---------- routes ---------- */
async function api(req, res, url) {
  const parts = url.pathname.split('/').filter(Boolean); // ['api', ...]
  const q = url.searchParams;
  if (url.pathname === '/api/questions' && rateLimited(req, res, 'questions', 60)) return;
  if (url.pathname.startsWith('/api/models') && rateLimited(req, res, 'models', 60)) return;
  if (url.pathname === '/api/books' && rateLimited(req, res, 'books', 120)) return;
  if (url.pathname.startsWith('/api/duel/') && rateLimited(req, res, 'duel-old', 60)) return;
  if ((url.pathname === '/api/activity' || url.pathname === '/api/session') &&
      rateLimited(req, res, 'activity-session', 120)) return;
  if (req.method === 'POST' && url.pathname === '/api/profile' &&
      rateLimited(req, res, 'profile-save', 20)) return;

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return json(res, 200, { ok: true, bankTotal: bankIndex().total || 0,
      books: booksIndex().total || 0, summaries: summariesIndex().total || 0,
      models: models().models.length,
      modelsLocked: models().models.filter(m => m.locked).length,
      teacher: teacherKind(), version: VERSION,
      challengeChannel: !!(process.env.CHALLENGE_CHANNEL_ID && process.env.BOT_TOKEN) });
  }
  if (req.method === 'GET' && url.pathname === '/api/subjects') {
    const idx = bankIndex();
    const subjects = {};
    for (const [code, [name, group, branch]] of Object.entries(SUBJECTS)) {
      const s = (idx.subjects || {})[code] || {};
      subjects[code] = { code, name, group, branch, count: s.count || 0,
        paths: s.paths || {}, difficulties: s.difficulties || {}, chapters: (lessonsData().subjects[code]||{}).chapters || [] };
    }
    return json(res, 200, { total: idx.total || 0, groups: GROUPS, subjects });
  }
  if (req.method === 'GET' && url.pathname === '/api/questions') {
    const code = safeCode(q.get('subject'));
    if (!code || !SUBJECTS[code]) return json(res, 400, { error: 'مادة غير معروفة' });
    const count = clampInt(q.get('count'), 10, 1, 50); /* capped: bulk bank scraping costs more */
    const diff = ['easy', 'med', 'hard'].includes(q.get('difficulty')) ? q.get('difficulty') : null;
    const p = q.get('path') && /^[\w.]{1,16}$/.test(q.get('path')) ? q.get('path') : null;
    const items = pickQuestions(code, { path: p, difficulty: diff, count }).map(fullQ);
    return json(res, 200, { subject: code, count: items.length, questions: items });
  }
  if (req.method === 'GET' && url.pathname === '/api/books') {
    const idx = booksIndex();
    if (q.get('meta') === '1') return json(res, 200, idx);
    const page = clampInt(q.get('page'), 1, 1, 100000);
    const needle = normAr(q.get('q') || '');
    const subject = q.get('subject') || '', category = q.get('category') || '', system = q.get('system') || '';
    let pool = booksCatalog();
    if (subject) pool = pool.filter(b => b.s === subject);
    if (category) pool = pool.filter(b => b.c === category);
    if (system) pool = pool.filter(b => b.y === system);
    if (needle) pool = pool.filter(b => b._n.includes(needle));
    const total = pool.length, per = 24, pages = Math.max(1, Math.ceil(total / per));
    const items = pool.slice((page - 1) * per, page * per).map(b => {
      const sizeMb = Number(b.z) || 0;
      const large = sizeMb > BOOKS_TELEGRAM_MAX_MB;
      const telegramOk = sizeMb === 0 || !large;
      return {
      i: b.i, t: b.t, s: b.s, c: b.c, y: b.y, z: b.z,
      size_mb: sizeMb || null, large, telegram_ok: telegramOk,
      file_name: /\.pdf$/i.test(b.t || '') ? b.t : (b.t || ('book_' + b.i)) + '.pdf',
      telegram_url: telegramOk ? 'https://t.me/QuestionBank_1bot?start=book_' + b.i : null,
      /* u is a relative /download/<token> path in the source catalog;
         absolutise server-side only (source host never shown in the UI text) */
      download_url: b.u ? (/^https?:\/\//.test(b.u) ? b.u
        : 'https://megalibrarybooks.apps.bot-hosting.cloud' + (b.u.startsWith('/') ? b.u : '/' + b.u)) : null };
    });
    return json(res, 200, { total, page, pages, items, index: idx });
  }
  if (req.method === 'GET' && url.pathname === '/api/models') {
    return json(res, 200, { models: models().models.map(m => ({ id: m.id, title: m.title,
      subject: m.subject, subjectName: m.subjectName, branch: m.branch, modelNo: m.modelNo,
      durationMinutes: m.durationMinutes, count: m.questions.length,
      essays: (m.essays || []).length, locked: !!m.locked, lockNote: m.lockNote,
      note: m.note })) });
  }
  if (req.method === 'GET' && url.pathname === '/api/models/lessons') {
    const subject = safeCode(q.get('subject'));
    if (!subject) return json(res, 400, { error: 'مادة غير معروفة' });
    return json(res, 200, modelLessonIndex(subject));
  }
  if (req.method === 'GET' && url.pathname === '/api/models/by-lesson') {
    const subject = safeCode(q.get('subject'));
    if (!subject) return json(res, 400, { error: 'مادة غير معروفة' });
    const chapter = q.get('chapter') || null;
    const lessonPath = q.get('path') || null;
    const unclassified = q.get('unclassified') === '1';
    const chapterOnly = q.get('chapter_only') === '1';
    const items = modelQuestionsByLesson(subject, { chapter, lessonPath, unclassified, chapterOnly });
    return json(res, 200, { subject, count: items.length, questions: items });
  }
  if (req.method === 'GET' && parts[1] === 'models' && parts[2]) {
    const m = models().models.find(x => x.id === decodeURIComponent(parts[2]));
    if (!m) return json(res, 404, { error: 'النموذج غير موجود' });
    if (m.locked) return json(res, 200, { id: m.id, title: m.title, subject: m.subject,
      modelNo: m.modelNo, locked: true, lockNote: m.lockNote, count: m.questions.length,
      questions: [], passages: [], essays: [] });
    const figPrefix = { phys: '', math_pure: 'mathpure-', math_applied: 'mathapplied-',
      bio: 'bio-', geo: 'geo-', stat_lit: 'stat-', hist: 'hist-', chem: 'chem-' }[m.subject];
    if (figPrefix !== undefined) {
      const figs = readJSON(path.join(DATA, 'model-figs-' + figPrefix + m.modelNo + '.json')) || {};
      const fill = (q) => q.figure && q.figure.startsWith('fig:')
        ? { ...q, figure: figs[q.figure.slice(4)] || null } : q;
      return json(res, 200, { ...m, questions: m.questions.map(fill),
        essays: (m.essays || []).map(fill) });
    }
    return json(res, 200, m);
  }
  if (req.method === 'GET' && url.pathname === '/api/summaries') return json(res, 200, summariesIndex());
  if (req.method === 'GET' && parts[1] === 'summaries' && parts[2]) {
    const code = safeCode(decodeURIComponent(parts[2]));
    if (!code) return json(res, 400, { error: 'مادة غير معروفة' });
    const dir = path.join(DATA, 'summaries');
    const d = readJSON(path.join(dir, code + '.json'));
    if (d && Array.isArray(d.pages)) return json(res, 200, d);
    // large subjects are split into <code>.partN.json shards (upload size limits)
    const pages = [];
    for (let n = 1; ; n++) {
      const part = readJSON(path.join(dir, code + '.part' + n + '.json'));
      if (!part || !Array.isArray(part.pages)) break;
      pages.push(...part.pages);
    }
    return json(res, 200, { subject: code, pages });
  }
  if (req.method === 'POST' && url.pathname === '/api/teacher') {
    const body = await readBody(req);
    const message = String(body?.message || '').slice(0, 8000).trim();
    if (!message) return json(res, 400, { error: 'اكتب سؤالك الأول' });
    if (teacherKind() === 'none')
      return json(res, 503, { error: 'المدرس الذكي يحتاج مفتاحاً: أضف GEMINI_API_KEY أو MODEL_API_KEY في إعدادات الخادم (Secrets) لتفعيله.' });
    try { return json(res, 200, { reply: await teacherReply(message) }); }
    catch { return json(res, 502, { error: 'المدرس الذكي مش متاح دلوقتي، حاول تاني بعد شوية.' }); }
  }

  /* duel */
  if (req.method === 'POST' && url.pathname === '/api/duel/create') {
    const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
    const code2 = safeCode(body.subject);
    if (!code2 || !SUBJECTS[code2]) return json(res, 400, { error: 'مادة غير معروفة' });
    const count = clampInt(body.count, 10, 3, 30);
    const dpath = body.path && /^[\w.]{1,16}$/.test(body.path) ? body.path : null;
    const questions = pickQuestions(code2, { count, path: dpath }).map(fullQ);
    if (!questions.length) return json(res, 503, { error: 'لا توجد أسئلة متاحة لهذه المادة بعد' });
    let code; do { code = crypto.randomBytes(4).toString('hex').slice(0, 6).toUpperCase(); } while (runtime.duels[code]);
    runtime.duels[code] = { code, subject: code2, questions, created: Date.now(),
      timer: { totalSec: clampTimer(body.totalSec, 10800),
               perQuestionSec: clampTimer(body.perQuestionSec, 3600) },
      players: [{ name: cleanName(body.name), id: String(body.tg_id || body.anon_id || '').slice(0, 64),
        answers: null, score: null }] };
    logEvent({ id: body.tg_id || body.anon_id, name: body.name, username: body.username,
      action: 'duel:create', meta: { subject: code2, detail: code } });
    /* prune old duels */
    const keys = Object.keys(runtime.duels);
    if (keys.length > 500) keys.sort((a, b) => runtime.duels[a].created - runtime.duels[b].created)
      .slice(0, keys.length - 500).forEach(k => delete runtime.duels[k]);
    saveRuntime();
    return json(res, 200, { code, duel: duelView(runtime.duels[code]) });
  }
  if (req.method === 'POST' && url.pathname === '/api/duel/join') {
    const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
    const d = runtime.duels[String(body.code || '').trim().toUpperCase()];
    if (!d) return json(res, 404, { error: 'الغرفة غير موجودة — تأكد من الكود' });
    const name = cleanName(body.name);
    if (!d.players.some(p => p.name === name)) {
      if (d.players.length >= 2) return json(res, 409, { error: 'الغرفة مكتملة' });
      d.players.push({ name, id: String(body.tg_id || body.anon_id || '').slice(0, 64),
        answers: null, score: null }); saveRuntime();
      logEvent({ id: body.tg_id || body.anon_id, name, username: body.username,
        action: 'duel:join', meta: { subject: d.subject, detail: d.code } });
    }
    return json(res, 200, { code: d.code, duel: duelView(d) });
  }
  if (parts[1] === 'duel' && parts[2] && parts[2] !== 'random') {
    const d = runtime.duels[decodeURIComponent(parts[2]).toUpperCase()];
    if (!d) return json(res, 404, { error: 'الغرفة غير موجودة' });
    if (req.method === 'GET' && !parts[3]) return json(res, 200, { duel: duelView(d) });
    if (req.method === 'POST' && parts[3] === 'answer') {
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const pid = String(body.tg_id || body.anon_id || '').slice(0, 64);
      const player = (pid && d.players.find(p => p.id && p.id === pid)) ||
        d.players.find(p => p.name === cleanName(body.name));
      if (!player) return json(res, 403, { error: 'أنت مش في الغرفة دي' });
      if (!Array.isArray(player.answers)) {
        const ans = Array.isArray(body.answers) ? body.answers.slice(0, d.questions.length) : [];
        player.answers = ans;
        player.score = d.questions.reduce((s, qq, i) => s + (ans[i] === qq.c ? 1 : 0), 0);
        saveRuntime();
      }
      return json(res, 200, { duel: duelView(d) });
    }
  }


  /* session / presence */
  if (req.method === 'POST' && url.pathname === '/api/session') {
    const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
    const verifiedUser = verifyInitData(body.initData);
    const freshAuth = verifiedUser && (!verifiedUser.authDate ||
      Date.now() / 1000 - verifiedUser.authDate < 24 * 3600);
    const id = (verifiedUser && verifiedUser.id) || String(body.tg_id || body.anon_id || '').slice(0,64);
    if (!id) return json(res, 200, { ok:true, online: onlineCount(), verified:false });
    const u = touchUser(id, (verifiedUser&&verifiedUser.name)||body.name,
      (verifiedUser&&verifiedUser.username)||body.username, !!verifiedUser,
      verifiedUser && verifiedUser.photo);
    if (!body.heartbeat) {
      u.logins = (u.logins||0)+1;
      logEvent({ id, name: u.name, username: u.username, action: 'login' });
    }
    saveRuntime();
    /* challenge session token: verified Telegram identity; anon only when
       BOT_TOKEN is unset (dev) — in production open the platform via the bot */
    const canChallenge = !runtime.bans[id] && (process.env.BOT_TOKEN ? !!freshAuth : true);
    return json(res, 200, { ok:true, banned:!!runtime.bans[id], verified:!!verifiedUser,
      signatureChecked: !!process.env.BOT_TOKEN, online: onlineCount(),
      session: canChallenge ? issueSession(u) : null,
      me: { name: u.displayName || u.name, photo: publicPhoto(u) },
      pendingInvite: canChallenge ? pendingInviteFor(u, Date.now()) : null });
  }
  if (req.method === 'GET' && url.pathname === '/api/online')
    return json(res, 200, { online: onlineCount(), waiting: runtime.queue.filter(x=>x.expires>Date.now()).length });

  /* random duel matchmaking */
  if (req.method === 'POST' && url.pathname === '/api/duel/random') {
    const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
    const name = cleanName(body.name);
    const subject = safeCode(body.subject) && SUBJECTS[body.subject] ? body.subject : null;
    const count = clampInt(body.count, 10, 3, 30);
    const now = Date.now();
    runtime.queue = runtime.queue.filter(x => x.expires > now && x.name !== name);
    const idx = runtime.queue.findIndex(x => (!subject || !x.subject || x.subject===subject) && x.count===count);
    if (idx >= 0) {
      const other = runtime.queue.splice(idx,1)[0];
      const code2 = subject || other.subject || 'arabic';
      const questions = pickQuestions(code2, { count }).map(fullQ);
      let code; do { code = crypto.randomBytes(4).toString('hex').slice(0,6).toUpperCase(); } while (runtime.duels[code]);
      runtime.duels[code] = { code, subject:code2, questions, created:now, random:true,
        timer: other.timer || { totalSec: clampTimer(body.totalSec, 10800),
                                perQuestionSec: clampTimer(body.perQuestionSec, 3600) },
        players:[{name:other.name,id:other.id||'',answers:null,score:null},
                 {name,id:String(body.tg_id||body.anon_id||'').slice(0,64),answers:null,score:null}] };
      saveRuntime();
      logEvent({ id: body.tg_id || body.anon_id, name, username: body.username,
        action: 'duel:random-match', meta: { subject: code2, detail: code } });
      logEvent({ id: other.id, name: other.name, username: other.username,
        action: 'duel:random-match', meta: { subject: code2, detail: code } });
      return json(res, 200, { matched:true, code, duel:duelView(runtime.duels[code]), online:onlineCount() });
    }
    const token = crypto.randomBytes(8).toString('hex');
    runtime.queue.push({ token, name, subject, count, at:now, expires:now+120000,
      timer: { totalSec: clampTimer(body.totalSec, 10800),
               perQuestionSec: clampTimer(body.perQuestionSec, 3600) },
      id:String(body.tg_id||body.anon_id||'').slice(0,64), username:String(body.username||'').slice(0,64) });
    saveRuntime();
    return json(res, 200, { matched:false, waiting:true, token, online:onlineCount(),
      waitingCount: runtime.queue.length, expiresIn:120 });
  }
  if (req.method === 'GET' && url.pathname === '/api/duel/random/status') {
    const token = q.get('token') || '', name = cleanName(q.get('name') || '');
    const now = Date.now();
    runtime.queue = runtime.queue.filter(x => x.expires > now);
    const mine = runtime.queue.find(x => x.token === token);
    if (mine) return json(res, 200, { matched:false, waiting:true, online:onlineCount(), waitingCount:runtime.queue.length });
    const d = Object.values(runtime.duels).filter(x=>x.random && x.created>now-180000 && x.players.some(p=>p.name===name))
      .sort((a,b)=>b.created-a.created)[0];
    if (d) return json(res, 200, { matched:true, code:d.code, duel:duelView(d), online:onlineCount() });
    return json(res, 200, { matched:false, waiting:false, expired:true, online:onlineCount() });
  }
  if (req.method === 'POST' && url.pathname === '/api/duel/random/cancel') {
    const body = await readBody(req);
    runtime.queue = runtime.queue.filter(x => x.token !== (body && body.token));
    saveRuntime();
    return json(res, 200, { ok:true });
  }


  /* ---------- challenge APIs (session token required) ---------- */
  if (parts[1] === 'avatar' && parts[2] && req.method === 'GET') {
    const u = Object.values(runtime.users).find(x => x.pubId === decodeURIComponent(parts[2]));
    const m = u && String(u.photo || '').match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!m) return json(res, 404, { error: 'لا توجد صورة' });
    return send(res, 200, Buffer.from(m[2], 'base64'), 'image/' + m[1],
      { 'Cache-Control': 'public, max-age=86400' });
  }
  if (parts[1] === 'challenge') {
    const meUser = sessionUser(req);
    if (!meUser) return json(res, 401, { error: 'افتح المنصة من بوت تيليجرام عشان تلعب التحدي بهويتك وصورتك' });
    if (runtime.bans[meUser.id]) return json(res, 403, { error: 'الحساب موقوف' });
    meUser.lastSeen = Date.now();
    const now = Date.now();
    const rl = (bucket, limit) => rateLimited(req, res, 'ch-' + bucket, limit, meUser.id) ||
      rateLimited(req, res, 'ch-ip-' + bucket, limit * 4);
    const myRoom = () => Object.values(runtime.challenges).find(r =>
      ['open','ready','playing'].includes(r.status) && r.players.some(p => p.id === meUser.id));

    if (req.method === 'GET' && parts[2] === 'online') {
      if (rl('online', 30)) return;
      const online = onlinePlayers(meUser, now);
      return json(res, 200, { online, count: online.length + 1,
        pendingInvite: pendingInviteFor(meUser, now) });
    }
    if (req.method === 'GET' && parts[2] === 'live') {
      if (rl('live', 30)) return;
      tickAllChallenges(now);
      const rooms = Object.values(runtime.challenges);
      const live = rooms.filter(r => r.status === 'playing' && r.isPublic)
        .sort((a, b) => b.startedAt - a.startedAt).slice(0, 30)
        .map(r => challengeRoomView(r, now, meUser.id, true));
      const open = rooms.filter(r => r.status === 'open' && r.isPublic)
        .sort((a, b) => b.createdAt - a.createdAt).slice(0, 30)
        .map(r => challengeRoomView(r, now, meUser.id, false));
      const online = onlinePlayers(meUser, now);
      return json(res, 200, { live, open, online, onlineCount: online.length + 1,
        channelEnabled: !!(process.env.CHALLENGE_CHANNEL_ID && process.env.BOT_TOKEN) });
    }
    if (req.method === 'GET' && parts[2] === 'history') {
      if (rl('history', 20)) return;
      tickAllChallenges(now);
      const mine = runtime.challengeHistory
        .filter(e => e.playerIds.includes(meUser.id))
        .sort((a, b) => b.at - a.at).slice(0, 30)
        .map(e => {
          const opp = e.players.find(p => p.pubId !== ensurePub(meUser).pubId) || null;
          const meP = e.players.find(p => p.pubId === meUser.pubId) || null;
          return { code: e.code, at: e.at, status: e.status, finishReason: e.finishReason,
            settings: e.settings,
            subjectName: (SUBJECTS[e.settings.subject] || [e.settings.subject])[0],
            outcome: CH.outcomeFor(e, meUser.id, meUser.pubId),
            myScore: meP ? meP.score : null,
            opponent: opp ? { pubId: opp.pubId, name: opp.name, photo: opp.photo, score: opp.score } : null };
        });
      return json(res, 200, { history: mine,
        stats: meUser.challengeStats || { wins: 0, losses: 0, draws: 0 } });
    }
    if (req.method === 'POST' && (parts[2] === 'create' || parts[2] === 'rematch')) {
      if (rl('create', 6)) return;
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      tickAllChallenges(now);
      const existing = myRoom();
      if (existing) return json(res, 409, { error: 'عندك تحدي مفتوح أو شغال بالفعل',
        code: existing.code, room: challengeRoomView(existing, now, meUser.id, false) });
      let settings, targetPubId = null, isPublic = false;
      if (parts[2] === 'rematch') {
        const entry = runtime.challengeHistory.find(e => e.code === String(body.code || '').toUpperCase() &&
          e.playerIds.includes(meUser.id));
        if (!entry) return json(res, 404, { error: 'المباراة دي مش موجودة في تاريخك' });
        settings = CH.rematchSettings(entry);
        const opp = entry.players.find(p => p.pubId !== ensurePub(meUser).pubId);
        targetPubId = opp ? opp.pubId : null;
      } else {
        settings = { subject: body.subject, path: body.path || null,
          count: +body.count, perQuestionSec: +body.perQuestionSec };
        targetPubId = body.targetPubId ? String(body.targetPubId).slice(0, 32) : null;
        isPublic = !!body.isPublic && !targetPubId;
      }
      if (!SUBJECTS[settings.subject]) return json(res, 400, { error: 'مادة غير معروفة' });
      let targetUser = null;
      if (targetPubId) {
        targetUser = Object.values(runtime.users).find(u => u.pubId === targetPubId);
        if (!targetUser || targetUser.id === meUser.id)
          return json(res, 400, { error: 'الطالب ده مش متاح للتحدي' });
        const cd = runtime.challengeCooldowns[meUser.id + '>' + targetUser.id] || 0;
        if (cd > now) return json(res, 429, { error: 'الطالب رفض أو انتهت دعوتك قبل كده — استنى شوية قبل ما تبعتله تاني' });
      }
      const created = CH.createRoom({ code: newChallengeCode(), host: challengePlayer(meUser),
        settings, targetPubId, isPublic, now });
      if (!created.ok) return json(res, 400, { error: created.message });
      const room = created.room;
      room.lessonName = lessonNameFor(settings.subject, settings.path);
      runtime.challenges[room.code] = room;
      saveRuntime();
      logEvent({ id: meUser.id, name: meUser.name, username: meUser.username,
        action: 'challenge:create', meta: { subject: settings.subject, detail: room.code } });
      let announced = false;
      if (isPublic && body.announce !== false) announced = await announceChallenge(room, meUser);
      return json(res, 200, { code: room.code, announced,
        inviteLink: 'https://t.me/QuestionBank_1bot/Quiz?startapp=c_' + room.code,
        room: challengeRoomView(room, now, meUser.id, false) });
    }
    /* room-scoped */
    const code = String(parts[2] || '').toUpperCase();
    const room = runtime.challenges[code];
    if (!room) return json(res, 404, { error: 'الغرفة غير موجودة أو انتهت' });
    tickChallenge(room, now);
    const isPlayer = room.players.some(p => p.id === meUser.id);
    const isTarget = room.targetPubId && room.targetPubId === ensurePub(meUser).pubId;
    const action = parts[3] || '';
    if (req.method === 'GET' && !action) {
      if (rl('room', 60)) return;
      if (room.targetPubId && !isPlayer && !isTarget)
        return json(res, 403, { error: 'التحدي ده موجه لطالب تاني' });
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, false) });
    }
    if (req.method === 'GET' && action === 'state') {
      if (rl('state', 120)) return;
      if (!isPlayer) return json(res, 403, { error: 'أنت مش في الغرفة دي' });
      const p = room.players.find(x => x.id === meUser.id); if (p) p.lastSeenAt = now;
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, false) });
    }
    if (req.method === 'GET' && action === 'spectate') {
      if (rl('spectate', 60)) return;
      if (room.targetPubId && !isPlayer && !isTarget)
        return json(res, 403, { error: 'المباراة دي خاصة' });
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, true) });
    }
    if (req.method === 'POST' && action === 'join') {
      if (rl('join', 10)) return;
      const otherRoom = myRoom();
      if (otherRoom && otherRoom.code !== room.code)
        return json(res, 409, { error: 'عندك تحدي مفتوح أو شغال بالفعل', code: otherRoom.code });
      const r = CH.joinRoom(room, challengePlayer(meUser), now);
      tickChallenge(room, now);
      if (!r.ok) return json(res, r.code === 'expired' ? 410 : 409, { error: r.message,
        room: challengeRoomView(room, now, meUser.id, false) });
      saveRuntime();
      logEvent({ id: meUser.id, name: meUser.name, username: meUser.username,
        action: 'challenge:accept', meta: { subject: room.settings.subject, detail: room.code } });
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, false) });
    }
    if (req.method === 'POST' && action === 'decline') {
      if (rl('decline', 10)) return;
      if (!isTarget) return json(res, 403, { error: 'الدعوة دي مش موجهة ليك' });
      const r = CH.declineRoom(room, meUser.id, now);
      finalizeChallenge(room); saveRuntime();
      if (!r.ok) return json(res, 409, { error: r.message });
      return json(res, 200, { ok: true });
    }
    if (req.method === 'POST' && action === 'settings') {
      if (rl('settings', 20)) return;
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const settings = { subject: body.subject, path: body.path || null,
        count: +body.count, perQuestionSec: +body.perQuestionSec };
      if (!SUBJECTS[settings.subject]) return json(res, 400, { error: 'مادة غير معروفة' });
      const r = CH.editSettings(room, meUser.id, settings, now);
      if (!r.ok) return json(res, 409, { error: r.message });
      room.lessonName = lessonNameFor(settings.subject, settings.path);
      saveRuntime();
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, false) });
    }
    if (req.method === 'POST' && action === 'ready') {
      if (rl('ready', 20)) return;
      const body = await readBody(req);
      const r = CH.setReady(room, meUser.id, !body || body.ready !== false, now);
      if (!r.ok) return json(res, 409, { error: r.message });
      if (r.bothReady) {
        const questions = pickQuestions(room.settings.subject,
          { path: room.settings.path, count: room.settings.count }).map(fullQ)
          .filter(q => Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.c));
        if (questions.length < room.settings.count) {
          room.players.forEach(p => { p.ready = false; });
          return json(res, 503, { error: 'الأسئلة المتاحة في المادة/الدرس ده أقل من العدد المختار — قلّل العدد أو غيّر الدرس' });
        }
        room.questions = questions;
        const started = CH.startRoom(room, questions.map(q => q.c), now);
        if (!started.ok) return json(res, 409, { error: started.message });
        logEvent({ id: meUser.id, name: meUser.name, username: meUser.username,
          action: 'challenge:start', meta: { subject: room.settings.subject, detail: room.code } });
      }
      saveRuntime();
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, false) });
    }
    if (req.method === 'POST' && action === 'answer') {
      if (rl('answer', 60)) return;
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const r = CH.answer(room, meUser.id, +body.qIndex, +body.choice, now);
      tickChallenge(room, now); saveRuntime();
      if (!r.ok && !['already-answered','too-late','revealing','stale-question'].includes(r.code))
        return json(res, 409, { error: r.message, room: challengeRoomView(room, now, meUser.id, false) });
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, false) });
    }
    if (req.method === 'POST' && action === 'cancel') {
      if (rl('cancel', 10)) return;
      const wasStatus = room.status;
      const r = CH.cancelRoom(room, meUser.id, now);
      tickChallenge(room, now); finalizeChallenge(room); saveRuntime();
      if (!r.ok) return json(res, 409, { error: r.message });
      if (wasStatus !== 'playing')
        logEvent({ id: meUser.id, name: meUser.name, username: meUser.username,
          action: 'challenge:cancel', meta: { subject: room.settings.subject, detail: room.code } });
      return json(res, 200, { room: challengeRoomView(room, now, meUser.id, false) });
    }
    return json(res, 404, { error: 'غير موجود' });
  }

  /* pomodoro points / shop / top / group */
  if (parts[1] === 'pomo') {
    const body = req.method === 'POST' ? await readBody(req) : null;
    if (req.method === 'POST' && !body) return json(res, 400, { error: 'طلب غير صالح' });
    const id = String((body && (body.tg_id || body.anon_id)) || q.get('id') || '').slice(0,64);
    if (req.method === 'GET' && parts[2] === 'top') {
      const top = Object.values(runtime.users).filter(u=>(u.pomoPoints||0)>0 || (u.studyMinutes||0)>0)
        .sort((a,b)=>(b.pomoPoints-a.pomoPoints)||(b.studyMinutes-a.studyMinutes)).slice(0,10)
        .map(u=>({ name:(u.name||'طالب').split(' ')[0], title:u.activeTitle||'', points:u.pomoPoints||0,
          minutes:Math.round(u.studyMinutes||0), streak:u.streak||0 }));
      return json(res, 200, { top });
    }
    if (!id) return json(res, 400, { error: 'معرف مطلوب' });
    const u = touchUser(id, body && body.name, body && body.username, false);
    if (runtime.bans[id]) return json(res, 403, { error: 'الحساب موقوف' });
    const pub = () => ({ points:u.pomoPoints||0, studyMinutes:Math.round(u.studyMinutes||0), cycles:u.cycles||0,
      streak:u.streak||0, longestStreak:u.longestStreak||0, freezes:u.freezes||0,
      xpBoostUntil:u.xpBoostUntil||0, titles:u.titles||[], activeTitle:u.activeTitle||'',
      fajr: cairoHour()>=5 && cairoHour()<8, shop: SHOP });
    if (req.method === 'GET' && parts[2] === 'me') return json(res, 200, pub());
    if (req.method === 'POST' && parts[2] === 'complete') {
      const minutes = Math.min(600, Math.max(0, +body.minutes || 0));
      const bet = [0,5,10,20].includes(+body.bet) ? +body.bet : 0;
      let gained = 1;
      if (u.xpBoostUntil > Date.now()) gained *= 2;
      if (cairoHour()>=5 && cairoHour()<8) gained *= 2;
      u.pomoPoints = (u.pomoPoints||0) + gained + bet*2;
      u.studyMinutes = (u.studyMinutes||0) + minutes;
      u.cycles = (u.cycles||0) + 1;
      updateStreak(u); saveRuntime();
      return json(res, 200, Object.assign(pub(), { gained, betWon: bet*2 }));
    }
    if (req.method === 'POST' && parts[2] === 'bet') {
      const bet = [5,10,20].includes(+body.bet) ? +body.bet : 0;
      if (!bet || (u.pomoPoints||0) < bet) return json(res, 400, { error: 'نقاطك لا تكفي لهذا الرهان' });
      u.pomoPoints -= bet; saveRuntime();
      return json(res, 200, pub());
    }
    if (req.method === 'POST' && parts[2] === 'shop') {
      const item = SHOP[body.item];
      if (!item) return json(res, 400, { error: 'عنصر غير معروف' });
      if ((u.pomoPoints||0) < item.price) return json(res, 400, { error: 'نقاطك لا تكفي' });
      u.pomoPoints -= item.price;
      if (body.item === 'freeze') u.freezes = (u.freezes||0)+1;
      else if (body.item === 'boost') u.xpBoostUntil = Date.now() + 24*3600*1000;
      else { u.titles = [...new Set([...(u.titles||[]), item.name])]; u.activeTitle = item.name; }
      saveRuntime();
      return json(res, 200, pub());
    }
    if (req.method === 'POST' && parts[2] === 'group' && parts[3] === 'create') {
      let code; do { code = crypto.randomBytes(4).toString('hex').slice(0,8).toUpperCase(); } while (runtime.pomoGroups[code]);
      runtime.pomoGroups[code] = { code, owner:u.name, study:+body.study||25, rest:+body.rest||5,
        created:Date.now(), participants:[u.name] };
      saveRuntime();
      logEvent({ id, name: u.name, username: u.username, action: 'pomo:group-create', meta: { detail: code } });
      return json(res, 200, { code, group: runtime.pomoGroups[code] });
    }
    if (req.method === 'POST' && parts[2] === 'group' && parts[3] === 'join') {
      const g = runtime.pomoGroups[String(body.code||'').trim().toUpperCase()];
      if (!g) return json(res, 404, { error: 'جلسة المجموعة غير موجودة' });
      if (!g.participants.includes(u.name)) g.participants.push(u.name);
      saveRuntime();
      logEvent({ id, name: u.name, username: u.username, action: 'pomo:group-join', meta: { detail: g.code } });
      return json(res, 200, { code:g.code, group:g });
    }
  }

  /* profile */
  if (req.method === 'GET' && url.pathname === '/api/profile') {
    /* public profile by opaque pubId: name+photo+bio+badges+stats ONLY.
       Own profile needs the session token. Username/ID never leave here. */
    const pub = String(q.get('pub') || '');
    if (pub) {
      const u = Object.values(runtime.users).find(x => x.pubId === pub);
      if (!u) return json(res, 404, { error: 'الملف الشخصي غير موجود' });
      return json(res, 200, { name: u.displayName || u.name, bio: u.bio || '',
        branch: u.branch || '', track: u.track || '', photo: publicPhoto(u),
        title: u.activeTitle || '', online: u.lastSeen > Date.now() - 75000,
        challengeStats: u.challengeStats || { wins: 0, losses: 0, draws: 0 } });
    }
    const meUser = sessionUser(req);
    const id = String(q.get('id') || '').slice(0, 64);
    if (!meUser || (id && meUser.id !== id))
      return json(res, 403, { error: 'الملف الشخصي خاص بصاحبه' });
    const u = meUser;
    return json(res, 200, { name: u.displayName || u.name, bio: u.bio || '',
      branch: u.branch || '', track: u.track || '',
      photo: (u.photo && u.photo.length <= 170000) ? u.photo : (u.tgPhoto || ''),
      hasUploadedPhoto: !!u.photo,
      points: (u.points || 0) + (u.pomoPoints || 0), exams: u.exams || 0,
      avgScore: avgScoreOf(u), streak: u.streak || 0, title: u.activeTitle || '',
      challengeStats: u.challengeStats || { wins: 0, losses: 0, draws: 0 } });
  }
  if (req.method === 'POST' && url.pathname === '/api/profile') {
    const body = await readBody(req, 262144);
    if (!body) return json(res, 400, { error: 'طلب غير صالح أو كبير جداً' });
    const verifiedUser = verifyInitData(body.initData);
    const id = (verifiedUser && verifiedUser.id) || String(body.tg_id || body.anon_id || '').slice(0, 64);
    if (!id) return json(res, 400, { error: 'معرف مطلوب' });
    if (runtime.bans[id]) return json(res, 403, { error: 'الحساب موقوف' });
    if (body.bio !== undefined && String(body.bio).length > 160)
      return json(res, 400, { error: 'النبذة أطول من 160 حرف' });
    if (body.branch !== undefined && !['', 'عام', 'أزهر'].includes(String(body.branch)))
      return json(res, 400, { error: 'الشعبة غير صحيحة' });
    if (body.track !== undefined && String(body.track).length > 40)
      return json(res, 400, { error: 'المسار أطول من 40 حرف' });
    if (body.photo !== undefined) {
      const photo = String(body.photo || '');
      if (photo !== '') {
        const m = photo.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/);
        if (!m) return json(res, 400, { error: 'الصورة غير صالحة — لازم JPEG أو PNG أو WebP' });
        const b64 = m[2];
        const decoded = Math.floor(b64.length * 3 / 4) - (b64.endsWith('==') ? 2 : (b64.endsWith('=') ? 1 : 0));
        if (photo.length > 170000 || decoded > 120 * 1024)
          return json(res, 400, { error: 'الصورة كبيرة جداً — الحد الأقصى 120KB' });
      }
    }
    const u = touchUser(id, (verifiedUser && verifiedUser.name) || body.name,
      (verifiedUser && verifiedUser.username) || body.username, !!verifiedUser,
      verifiedUser && verifiedUser.photo);
    if (body.name !== undefined && String(body.name).trim()) {
      u.displayName = cleanName(body.name); u.name = u.displayName;
    }
    if (body.bio !== undefined) u.bio = String(body.bio || '').slice(0, 160);
    if (body.branch !== undefined) u.branch = String(body.branch || '');
    if (body.track !== undefined) u.track = String(body.track || '').slice(0, 40);
    if (body.photo !== undefined) u.photo = String(body.photo || '');
    saveRuntime();
    logEvent({ id, name: u.name, username: u.username, action: 'profile:update' });
    return json(res, 200, { ok: true, profile: { name: u.displayName || u.name,
      bio: u.bio || '', branch: u.branch || '', track: u.track || '',
      photo: u.photo || u.tgPhoto || '', hasUploadedPhoto: !!u.photo,
      points: (u.points || 0) + (u.pomoPoints || 0), exams: u.exams || 0, avgScore: avgScoreOf(u),
      challengeStats: u.challengeStats || { wins: 0, losses: 0, draws: 0 } } });
  }

  /* leaderboard (public: no ids/usernames) */
  if (req.method === 'GET' && url.pathname === '/api/leaderboard') {
    const top = Object.values(runtime.users).filter(u => !runtime.bans[u.id])
      .map(u => ({ name: u.displayName || u.name, photo: publicPhoto(u),
        points: (u.points || 0) + (u.pomoPoints || 0), exams: u.exams || 0, title: u.activeTitle || '' }))
      .sort((a, b) => b.points - a.points).slice(0, 20);
    return json(res, 200, { top });
  }

  /* activity + admin */
  if (req.method === 'POST' && url.pathname === '/api/activity') {
    const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
    const tgId = String(body.tg_id || '').slice(0, 32);
    const id = tgId || String(body.anon_id || '').slice(0, 64);
    if (id && runtime.bans[id]) return json(res, 200, { ok: false, banned: true });
    const _u = touchUser(id, body.name, body.username, false);
    const hasScore = body.score !== null && body.score !== undefined && Number.isFinite(+body.score);
    const rawAction = String(body.action || '').slice(0, 60);
    const action = /^[a-z]+(:[\w.-]+)?$/.test(rawAction) ? rawAction : 'other';
    /* challenge/duel results are server-graded: client score never adds points.
       (quiz/model client scores remain until full server grading — documented) */
    if (_u && /^(quiz|model):/.test(action)) { _u.exams = (_u.exams || 0) + 1;
      if (hasScore) _u.points = (_u.points || 0) + Math.max(0, Math.min(100, +body.score)) * 10; }
    if (_u && hasScore && /^(quiz|model)(:|$)/.test(action)) {
      _u.scoreSum = (_u.scoreSum || 0) + (+body.score);
      _u.scoreCount = (_u.scoreCount || 0) + 1;
    }
    const metaIn = (body.meta && typeof body.meta === 'object') ? body.meta
      : { subject: body.subject, total: body.total, detail: body.detail };
    logEvent({ id, name: body.name, username: body.username, action,
      score: hasScore ? +body.score : null, meta: metaIn });
    saveRuntime();
    return json(res, 200, { ok: true, banned: false });
  }
  if (parts[1] === 'admin') {
    if (!process.env.ADMIN_PIN) return json(res, 503, { error: 'لوحة الأدمن مقفلة: عيّن ADMIN_PIN في إعدادات الخادم لتفعيلها.' });
    const ip = clientIp(req);
    const failRec = adminFails.get(ip);
    if (failRec && failRec.lockUntil > Date.now())
      return json(res, 429, { error: 'محاولات كثيرة خاطئة — اللوحة مقفولة مؤقتاً 10 دقائق' });
    const pin = String(req.headers['x-admin-pin'] || '');
    const a = Buffer.from(pin), b = Buffer.from(process.env.ADMIN_PIN);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      const now = Date.now();
      let rec = adminFails.get(ip);
      if (!rec || now - rec.windowStart > 10 * 60 * 1000) rec = { fails: 0, windowStart: now, lockUntil: 0 };
      rec.fails++;
      if (rec.fails >= 5) { rec.lockUntil = now + 10 * 60 * 1000; adminFails.set(ip, rec);
        return json(res, 429, { error: 'محاولات كثيرة خاطئة — اللوحة مقفولة مؤقتاً 10 دقائق' }); }
      adminFails.set(ip, rec);
      return json(res, 401, { error: 'رقم PIN غير صحيح' });
    }
    adminFails.delete(ip);
    if (process.env.ADMIN_TELEGRAM_ID) {
      const claimed = String(req.headers['x-admin-tg'] || '');
      const vUser = verifyInitData(String(req.headers['x-admin-init'] || ''));
      const who = process.env.BOT_TOKEN ? (vUser && vUser.id) : ((vUser && vUser.id) || claimed);
      if (who !== String(process.env.ADMIN_TELEGRAM_ID))
        return json(res, 403, { error: 'لوحة المطور متاحة لصاحب المنصة فقط' });
    }
    if (req.method === 'GET' && url.pathname === '/api/admin/export.csv') {
      const esc = (v) => { let t = String(v === null || v === undefined ? '' : v);
        if (/^[=+\-@]/.test(t)) t = "'" + t;
        return '"' + t.replace(/"/g, '""') + '"'; };
      const rows = [['id','name','username','firstSeen','lastSeen','logins','exams','avgScore','points','banned','verified','branch']];
      for (const u of Object.values(runtime.users).sort((x, y) => y.lastSeen - x.lastSeen)) {
        rows.push([u.id, u.name, u.username || '',
          u.firstSeen ? new Date(u.firstSeen).toISOString() : '',
          u.lastSeen ? new Date(u.lastSeen).toISOString() : '',
          u.logins || 0, u.exams || 0, avgScoreOf(u),
          (u.points || 0) + (u.pomoPoints || 0),
          !!runtime.bans[u.id], !!u.verified, u.branch || '']);
      }
      const csv = '﻿' + rows.map(r => r.map(esc).join(',')).join('\r\n') + '\r\n';
      return send(res, 200, csv, 'text/csv; charset=utf-8',
        { 'Content-Disposition': 'attachment; filename="qbank-users.csv"' });
    }
    if (req.method === 'GET' && url.pathname === '/api/admin/overview') {
      const search = (q.get('q') || '').toLowerCase();
      const now = Date.now();
      const dayStart = Date.parse(cairoDay() + 'T00:00:00Z') - 2 * 3600 * 1000;
      const allUsers = Object.values(runtime.users);
      let users = allUsers.map(u => ({ id:u.id, name:u.name, username:u.username||'',
        firstSeen:u.firstSeen, lastSeen:u.lastSeen, logins:u.logins||0, exams:u.exams||0,
        points:u.points||0, pomoPoints:u.pomoPoints||0, studyMinutes:Math.round(u.studyMinutes||0),
        streak:u.streak||0, verified:!!u.verified, banned:!!runtime.bans[u.id],
        bio:u.bio||'', branch:u.branch||'', track:u.track||'',
        photo:(u.photo && u.photo.length <= 170000) ? u.photo : '',
        avgScore:avgScoreOf(u), scoreCount:u.scoreCount||0, online:u.lastSeen > now - 75000,
        challengeStats:u.challengeStats||{wins:0,losses:0,draws:0} }))
        .sort((x,y)=>y.lastSeen-x.lastSeen);
      if (search) users = users.filter(u => (u.name+' '+u.username+' '+u.id).toLowerCase().includes(search));
      const isQuiz = (ev) => /^quiz(:|$)/.test(String(ev.action || ''));
      const waiting = runtime.queue.filter(x => x.expires > now);
      const duelList = Object.values(runtime.duels).sort((x, y) => y.created - x.created);
      const stats = { totalUsers: allUsers.length,
        todayUsers: allUsers.filter(u => u.lastSeen >= dayStart).length,
        online: onlineCount(), waiting: waiting.length,
        banned: Object.keys(runtime.bans).length,
        quizzesToday: runtime.activity.filter(ev => isQuiz(ev) && ev.at >= dayStart).length,
        quizzesTotal: runtime.activity.filter(isQuiz).length,
        duelRoomsActive: duelList.filter(d => now - d.created < 2 * 3600 * 1000 &&
          !(d.players.length >= 2 && d.players.every(pl => Array.isArray(pl.answers)))).length,
        challengeLive: Object.values(runtime.challenges).filter(r => r.status === 'playing').length,
        challengeOpen: Object.values(runtime.challenges).filter(r => r.status === 'open' || r.status === 'ready').length,
        challengeToday: runtime.challengeHistory.filter(e => e.at >= dayStart).length,
        pomoGroups: Object.keys(runtime.pomoGroups).length };
      /* charts (Cairo = UTC+2, same convention as cairoDay/cairoHour) */
      const cairoDayOf = (ts) => new Date(ts + 2 * 3600 * 1000).toISOString().slice(0, 10);
      const days = [];
      for (let i = 13; i >= 0; i--)
        days.push(new Date(Date.parse(cairoDay() + 'T00:00:00Z') - i * 86400000).toISOString().slice(0, 10));
      const entryEvents = runtime.activity.filter(ev => ev.action === 'login' || ev.action === 'open');
      const entrySource = entryEvents.length ? entryEvents.map(ev => ev.at)
        : allUsers.map(u => u.firstSeen).filter(Boolean);
      const entries14 = days.map(day => ({ day,
        count: entrySource.filter(ts => cairoDayOf(ts) === day).length }));
      const bySubject = {};
      for (const ev of runtime.activity) {
        const m = String(ev.action || '').match(/^quiz:([\w.-]+)$/);
        if (m) bySubject[m[1]] = (bySubject[m[1]] || 0) + 1;
      }
      const quizzesBySubject = Object.entries(bySubject)
        .map(([subject, count]) => ({ subject, name: (SUBJECTS[subject] || [subject])[0], count }))
        .sort((x, y) => y.count - x.count);
      const activityByHour = new Array(24).fill(0);
      for (const ev of runtime.activity)
        if (ev.at) activityByHour[new Date(ev.at + 2 * 3600 * 1000).getUTCHours()]++;
      const charts = { entries14, quizzesBySubject, activityByHour,
        newVsReturning: { newToday: allUsers.filter(u => u.firstSeen >= dayStart).length,
          returningToday: allUsers.filter(u => u.lastSeen >= dayStart && u.firstSeen < dayStart).length } };
      const groups = {
        duelRooms: duelList.slice(0, 100).map(d => ({ code: d.code, subject: d.subject,
          players: d.players.map(pl => pl.name),
          status: (d.players.length >= 2 && d.players.every(pl => Array.isArray(pl.answers))) ? 'finished'
            : (d.players.length < 2 ? 'waiting' : 'playing'),
          created: d.created })),
        queue: waiting.map(x => ({ name: x.name, subject: x.subject || '', count: x.count, at: x.at })),
        pomoGroups: Object.values(runtime.pomoGroups).sort((x, y) => y.created - x.created)
          .slice(0, 100).map(g => ({ code: g.code, owner: g.owner,
            participants: g.participants || [], created: g.created })),
        challenges: Object.values(runtime.challenges)
          .sort((x, y) => y.createdAt - x.createdAt).slice(0, 100)
          .map(r => { tickChallenge(r, now); return { code: r.code, status: r.status,
            finishReason: r.finishReason, subject: r.settings.subject,
            subjectName: (SUBJECTS[r.settings.subject] || [r.settings.subject])[0],
            lessonName: r.lessonName || null, count: r.settings.count,
            perQuestionSec: r.settings.perQuestionSec, isPublic: r.isPublic,
            createdAt: r.createdAt,
            players: r.players.map(pl => ({ name: pl.name, username: pl.username || '',
              id: pl.id, score: pl.score })) }; }),
        challengeChannel: !!(process.env.CHALLENGE_CHANNEL_ID && process.env.BOT_TOKEN),
        note: 'مجموعات تيليجرام الخارجية مش ظاهرة للمنصة؛ اللي ظاهر هنا غرف التحدي وقائمة الانتظار وجلسات بومودورو داخل المنصة بس.' };
      return json(res, 200, { users, totalUsers: stats.totalUsers, todayUsers: stats.todayUsers,
        online: stats.online, waiting: stats.waiting,
        signatureChecked: !!process.env.BOT_TOKEN, allowlist: !!process.env.ADMIN_TELEGRAM_ID,
        recent: runtime.activity.slice(-200).reverse(), bans: Object.keys(runtime.bans),
        duels: Object.keys(runtime.duels).length, stats, charts, groups });
    }
    if (req.method === 'POST' && url.pathname === '/api/admin/delete-user') {
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const id = String(body.id || '').slice(0,64);
      const gone = runtime.users[id];
      delete runtime.users[id];
      runtime.activity = runtime.activity.filter(ev => ev.tg_id !== id && ev.id !== id);
      saveRuntime();
      logEvent({ id: '', name: 'admin', action: 'admin:delete-user',
        meta: { detail: id + (gone ? ' ' + gone.name : '') } });
      return json(res, 200, { ok:true });
    }
    if (req.method === 'POST' && url.pathname === '/api/admin/challenge-cancel') {
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const room = runtime.challenges[String(body.code || '').toUpperCase()];
      if (!room) return json(res, 404, { error: 'الغرفة غير موجودة' });
      if (['open','ready','playing'].includes(room.status)) {
        room.status = 'cancelled';
        room.finishReason = 'cancelled'; room.finishedAt = Date.now();
        finalizeChallenge(room); saveRuntime();
      }
      logEvent({ id: '', name: 'admin', action: 'admin:challenge-cancel',
        meta: { detail: room.code } });
      return json(res, 200, { ok: true });
    }
    if (req.method === 'POST' && url.pathname === '/api/admin/ban') {
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const tgId = String(body.tg_id || '').slice(0, 64);
      if (!tgId) return json(res, 400, { error: 'tg_id مطلوب' });
      if (body.banned) runtime.bans[tgId] = true; else delete runtime.bans[tgId];
      saveRuntime();
      logEvent({ id: '', name: 'admin', action: body.banned ? 'admin:ban' : 'admin:unban',
        meta: { detail: tgId } });
      return json(res, 200, { ok: true, tg_id: tgId, banned: !!runtime.bans[tgId] });
    }
  }
  return json(res, 404, { error: 'غير موجود' });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'غير مسموح' });
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    const relSegs = rel.split('/').filter(Boolean);
    if (relSegs.some(seg => seg.startsWith('.')) ||
        ['.json', '.md', '.py', '.sh'].includes(path.extname(rel).toLowerCase()))
      return json(res, 404, { error: 'غير موجود' });
    const file = path.normalize(path.join(PUBLIC, rel));
    if (!file.startsWith(PUBLIC + path.sep) && file !== PUBLIC) return json(res, 404, { error: 'غير موجود' });
    fs.readFile(file, (err, buf) => {
      if (err) {
        /* SPA fallback for extensionless paths */
        if (!path.extname(rel)) return fs.readFile(path.join(PUBLIC, 'index.html'),
          (e2, b2) => e2 ? json(res, 404, { error: 'غير موجود' }) : send(res, 200, b2, MIME['.html']));
        return json(res, 404, { error: 'غير موجود' });
      }
      const ext = path.extname(file).toLowerCase();
      const type = MIME[ext] || 'application/octet-stream';
      if (req.method === 'HEAD') return send(res, 200, '', type);
      if (['.js', '.css', '.html'].includes(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) {
        const gz = zlib.gzipSync(buf, { level: 6 });
        return send(res, 200, gz, type, { 'Content-Encoding': 'gzip', 'Vary': 'Accept-Encoding',
          'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400, immutable' });
      }
      send(res, 200, buf, type, ext === '.html' ? { 'Cache-Control': 'no-cache' } : {});
    });
  } catch { try { json(res, 500, { error: 'خطأ في الخادم' }); } catch {} }
});
server.listen(PORT, () => console.log('[qbank] listening on ' + PORT + ' bank=' + (bankIndex().total || 0)));
