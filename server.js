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
const VERSION = 'qbank-altare-20261212h-hidden-admin-3taps';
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
  return { q: String(text), o: (opts || []).map(String), c: Number.isInteger(c) ? c : 0,
           e: String(q.e ?? q.explanation ?? q.solution ?? ''),
           lesson: q.lesson || null, hasFigure: !!(q.has_figure ?? q.hasFigure),
           passage: q.passage ?? q.passage_text ?? q.passageText ?? null };
}
function models() {
  if (cache.models) return cache.models;
  const raw = readJSON(path.join(DATA, 'models.json'));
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
             subjectName: m.subject_name || null,
             durationMinutes: m.durationMinutes || m.duration || 180,
             questions: qs, passages };
  });
  cache.models = { models: out };
  return cache.models;
}

/* ---------- runtime state (duels / activity / bans) ---------- */
const RUNTIME_FILE = path.join(ROOT, 'data-runtime.json');
let runtime = { duels: {}, activity: [], bans: {}, users: {}, queue: [], pomoGroups: {} };
try { const r = readJSON(RUNTIME_FILE); if (r && typeof r === 'object') runtime = { duels: r.duels || {}, activity: r.activity || [], bans: r.bans || {}, users: r.users || {}, queue: r.queue || [], pomoGroups: r.pomoGroups || {} }; } catch {}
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
function send(res, status, body, type) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(String(body));
  res.writeHead(status, {
    'Content-Type': type || 'application/json; charset=utf-8',
    'Content-Length': buf.length,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'no-store',
    'X-Permitted-Cross-Domain-Policies': 'none',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' https://telegram.org; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' https:; connect-src 'self' https://api.aladhan.com https://api.mp3quran.net; frame-ancestors 'self' https://web.telegram.org https://*.telegram.org; base-uri 'self'; form-action 'self'", 
  });
  res.end(buf);
}
const json = (res, status, obj) => send(res, status, JSON.stringify(obj));
function readBody(req) {
  return new Promise((resolve) => {
    let size = 0; const chunks = [];
    req.on('data', (ch) => { size += ch.length; if (size > 65536) { req.destroy(); resolve(null); } else chunks.push(ch); });
    req.on('end', () => { try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch { resolve(null); } });
    req.on('error', () => resolve(null));
  });
}
const clampInt = (v, def, min, max) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def; };
const cleanName = (v) => String(v || 'طالب').slice(0, 60).trim() || 'طالب';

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
    status: finished ? 'finished' : (d.players.length < 2 ? 'waiting' : 'playing'),
    players: d.players.map(p => ({ name: p.name, answered: Array.isArray(p.answers),
      score: finished ? p.score : null })),
    questions: d.questions.map(q => finished ? fullQ(q) : { p: q.p, d: q.d, q: q.q, o: q.o }) };
  if (finished) view.answers = d.players.map(p => ({ name: p.name, answers: p.answers, score: p.score }));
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
    return { id: String(user.id||''), username: user.username||'', name: [user.first_name,user.last_name].filter(Boolean).join(' ') };
  } catch { return null; }
}
function touchUser(id, name, username, verified) {
  const key = String(id || '').slice(0,64); if (!key) return null;
  const now = Date.now();
  let u = runtime.users[key];
  if (!u) u = runtime.users[key] = { id:key, name:cleanName(name), username:String(username||'').slice(0,64),
    firstSeen:now, lastSeen:now, logins:0, exams:0, points:0, pomoPoints:0, studyMinutes:0, cycles:0,
    streak:0, longestStreak:0, lastActiveDay:'', freezes:0, xpBoostUntil:0, titles:[], activeTitle:'',
    verified:!!verified, banned:false };
  if (name) u.name = cleanName(name);
  if (username) u.username = String(username).slice(0,64);
  if (verified) u.verified = true;
  u.lastSeen = now; u.banned = !!runtime.bans[key];
  return u;
}
function onlineCount() { const t=Date.now()-90000; return Object.values(runtime.users).filter(u=>u.lastSeen>t).length; }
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

/* ---------- routes ---------- */
async function api(req, res, url) {
  const parts = url.pathname.split('/').filter(Boolean); // ['api', ...]
  const q = url.searchParams;

  if (req.method === 'GET' && url.pathname === '/api/health') {
    return json(res, 200, { ok: true, bankTotal: bankIndex().total || 0,
      books: booksIndex().total || 0, summaries: summariesIndex().total || 0,
      models: models().models.length, teacher: teacherKind(), version: VERSION });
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
    const count = clampInt(q.get('count'), 10, 1, 100);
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
    const items = pool.slice((page - 1) * per, page * per).map(b => ({
      i: b.i, t: b.t, s: b.s, c: b.c, y: b.y, z: b.z,
      telegram_url: 'https://t.me/QuestionBank_1bot?start=book_' + b.i,
      /* u is a relative /download/<token> path in the source catalog;
         absolutise server-side only (source host never shown in the UI) */
      download_url: b.u ? (/^https?:\/\//.test(b.u) ? b.u
        : 'https://megalibrarybooks.apps.bot-hosting.cloud' + (b.u.startsWith('/') ? b.u : '/' + b.u)) : null }));
    return json(res, 200, { total, page, pages, items, index: idx });
  }
  if (req.method === 'GET' && url.pathname === '/api/models') {
    return json(res, 200, { models: models().models.map(m => ({ id: m.id, title: m.title,
      subject: m.subject, durationMinutes: m.durationMinutes, count: m.questions.length })) });
  }
  if (req.method === 'GET' && parts[1] === 'models' && parts[2]) {
    const m = models().models.find(x => x.id === decodeURIComponent(parts[2]));
    return m ? json(res, 200, m) : json(res, 404, { error: 'النموذج غير موجود' });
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
      players: [{ name: cleanName(body.name), answers: null, score: null }] };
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
      d.players.push({ name, answers: null, score: null }); saveRuntime();
    }
    return json(res, 200, { code: d.code, duel: duelView(d) });
  }
  if (parts[1] === 'duel' && parts[2] && parts[2] !== 'random') {
    const d = runtime.duels[decodeURIComponent(parts[2]).toUpperCase()];
    if (!d) return json(res, 404, { error: 'الغرفة غير موجودة' });
    if (req.method === 'GET' && !parts[3]) return json(res, 200, { duel: duelView(d) });
    if (req.method === 'POST' && parts[3] === 'answer') {
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const player = d.players.find(p => p.name === cleanName(body.name));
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
    const id = (verifiedUser && verifiedUser.id) || String(body.tg_id || body.anon_id || '').slice(0,64);
    if (!id) return json(res, 200, { ok:true, online: onlineCount(), verified:false });
    const u = touchUser(id, (verifiedUser&&verifiedUser.name)||body.name,
      (verifiedUser&&verifiedUser.username)||body.username, !!verifiedUser);
    if (!body.heartbeat) {
      u.logins = (u.logins||0)+1;
      runtime.activity.push({ tg_id:id, name:u.name, username:u.username, action:'login', score:null, at:Date.now() });
    }
    if (runtime.activity.length > 5000) runtime.activity = runtime.activity.slice(-5000);
    saveRuntime();
    return json(res, 200, { ok:true, banned:!!runtime.bans[id], verified:!!verifiedUser,
      signatureChecked: !!process.env.BOT_TOKEN, online: onlineCount() });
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
        players:[{name:other.name,answers:null,score:null},{name,answers:null,score:null}] };
      saveRuntime();
      return json(res, 200, { matched:true, code, duel:duelView(runtime.duels[code]), online:onlineCount() });
    }
    const token = crypto.randomBytes(8).toString('hex');
    runtime.queue.push({ token, name, subject, count, at:now, expires:now+120000 });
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
      return json(res, 200, { code, group: runtime.pomoGroups[code] });
    }
    if (req.method === 'POST' && parts[2] === 'group' && parts[3] === 'join') {
      const g = runtime.pomoGroups[String(body.code||'').trim().toUpperCase()];
      if (!g) return json(res, 404, { error: 'جلسة المجموعة غير موجودة' });
      if (!g.participants.includes(u.name)) g.participants.push(u.name);
      saveRuntime();
      return json(res, 200, { code:g.code, group:g });
    }
  }

  /* activity + admin */
  if (req.method === 'POST' && url.pathname === '/api/activity') {
    const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
    const tgId = String(body.tg_id || '').slice(0, 32);
    if (tgId && runtime.bans[tgId]) return json(res, 200, { ok: false, banned: true });
    const _u = touchUser(tgId || String(body.anon_id||''), body.name, body.username, false);
    const hasScore = body.score !== null && body.score !== undefined && Number.isFinite(+body.score);
    if (_u && String(body.action||'').match(/^(quiz|model|duel):/)) { _u.exams=(_u.exams||0)+1;
      if (hasScore) _u.points=(_u.points||0)+(+body.score)*10; }
    runtime.activity.push({ tg_id: tgId, name: cleanName(body.name), username: String(body.username||'').slice(0,64),
      action: String(body.action || '').slice(0, 60),
      score: hasScore ? +body.score : null, at: Date.now() });
    if (runtime.activity.length > 5000) runtime.activity = runtime.activity.slice(-5000);
    saveRuntime();
    return json(res, 200, { ok: true, banned: false });
  }
  if (parts[1] === 'admin') {
    if (!process.env.ADMIN_PIN) return json(res, 503, { error: 'لوحة الأدمن مقفلة: عيّن ADMIN_PIN في إعدادات الخادم لتفعيلها.' });
    const pin = String(req.headers['x-admin-pin'] || '');
    const a = Buffer.from(pin), b = Buffer.from(process.env.ADMIN_PIN);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return json(res, 401, { error: 'رقم PIN غير صحيح' });
    if (process.env.ADMIN_TELEGRAM_ID) {
      const claimed = String(req.headers['x-admin-tg'] || '');
      const vUser = verifyInitData(String(req.headers['x-admin-init'] || ''));
      const who = process.env.BOT_TOKEN ? (vUser && vUser.id) : ((vUser && vUser.id) || claimed);
      if (who !== String(process.env.ADMIN_TELEGRAM_ID))
        return json(res, 403, { error: 'لوحة المطور متاحة لصاحب المنصة فقط' });
    }
    if (req.method === 'GET' && url.pathname === '/api/admin/overview') {
      const search = (q.get('q') || '').toLowerCase();
      let users = Object.values(runtime.users).map(u => ({ id:u.id, name:u.name, username:u.username||'',
        firstSeen:u.firstSeen, lastSeen:u.lastSeen, logins:u.logins||0, exams:u.exams||0,
        points:u.points||0, pomoPoints:u.pomoPoints||0, studyMinutes:Math.round(u.studyMinutes||0),
        streak:u.streak||0, verified:!!u.verified, banned:!!runtime.bans[u.id] }))
        .sort((x,y)=>y.lastSeen-x.lastSeen);
      if (search) users = users.filter(u => (u.name+' '+u.username+' '+u.id).toLowerCase().includes(search));
      const dayStart = Date.parse(cairoDay()+'T00:00:00Z') - 2*3600*1000;
      return json(res, 200, { users, totalUsers:Object.keys(runtime.users).length,
        todayUsers:Object.values(runtime.users).filter(u=>u.lastSeen>=dayStart).length,
        online:onlineCount(), waiting:runtime.queue.filter(x=>x.expires>Date.now()).length,
        signatureChecked: !!process.env.BOT_TOKEN, allowlist: !!process.env.ADMIN_TELEGRAM_ID,
        recent: runtime.activity.slice(-100).reverse(), bans: Object.keys(runtime.bans),
        duels: Object.keys(runtime.duels).length });
    }
    if (req.method === 'POST' && url.pathname === '/api/admin/delete-user') {
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const id = String(body.id || '').slice(0,64);
      delete runtime.users[id];
      runtime.activity = runtime.activity.filter(ev => ev.tg_id !== id);
      saveRuntime();
      return json(res, 200, { ok:true });
    }
    if (req.method === 'POST' && url.pathname === '/api/admin/ban') {
      const body = await readBody(req); if (!body) return json(res, 400, { error: 'طلب غير صالح' });
      const tgId = String(body.tg_id || '').slice(0, 64);
      if (!tgId) return json(res, 400, { error: 'tg_id مطلوب' });
      if (body.banned) runtime.bans[tgId] = true; else delete runtime.bans[tgId];
      saveRuntime();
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
    const file = path.normalize(path.join(PUBLIC, rel));
    if (!file.startsWith(PUBLIC + path.sep) && file !== PUBLIC) return json(res, 404, { error: 'غير موجود' });
    fs.readFile(file, (err, buf) => {
      if (err) {
        /* SPA fallback for extensionless paths */
        if (!path.extname(rel)) return fs.readFile(path.join(PUBLIC, 'index.html'),
          (e2, b2) => e2 ? json(res, 404, { error: 'غير موجود' }) : send(res, 200, b2, MIME['.html']));
        return json(res, 404, { error: 'غير موجود' });
      }
      send(res, 200, req.method === 'HEAD' ? '' : buf, MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
    });
  } catch { try { json(res, 500, { error: 'خطأ في الخادم' }); } catch {} }
});
server.listen(PORT, () => console.log('[qbank] listening on ' + PORT + ' bank=' + (bankIndex().total || 0)));
