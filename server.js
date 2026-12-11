import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const PUBLIC = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3000);
const APP_VERSION = '20261211e'; // bump on every deploy — must match app.js/index.html
const HOST = '0.0.0.0';

// ---------- Question bank: sharded by subject, NEVER wiped ----------
// The bank lives in public/bank/index.json + one JSON shard per subject
// (32 shards, 120,383 questions total, each file < 4 MB so it fits GitHub's
// 25 MB per-file limit). It is loaded from the bundled files on every boot.
// A redeploy must never reset it to zero: we never delete, never accept an
// "empty full resync", and never wipe on a sync signal.
function loadBank() {
  const base = fs.existsSync(path.join(DIST, 'bank', 'index.json')) ? path.join(DIST, 'bank') : path.join(PUBLIC, 'bank');
  const idx = JSON.parse(fs.readFileSync(path.join(base, 'index.json'), 'utf-8'));
  const list = [];
  for (const sh of idx.shards) {
    const arr = JSON.parse(fs.readFileSync(path.join(base, path.basename(sh.file)), 'utf-8'));
    list.push(...arr);
  }
  return { list, total: idx.total };
}
let bank = [];
let bankBySubject = {};
try {
  const loaded = loadBank();
  bank = loaded.list;
  for (const q of bank) bankBySubject[q.subject] = (bankBySubject[q.subject] || 0) + 1;
  console.log(`[bank] loaded ${bank.length} questions from ${Object.keys(bankBySubject).length} subject shards`);
  if (bank.length !== 120383) console.warn(`[bank] WARNING: expected 120383 questions, found ${bank.length}`);
} catch (e) {
  console.error('[bank] FAILED to load bundled shards, trying legacy questions.json:', e.message);
  try {
    const LEGACY = fs.existsSync(path.join(DIST, 'questions.json')) ? path.join(DIST, 'questions.json') : path.join(PUBLIC, 'questions.json');
    bank = JSON.parse(fs.readFileSync(LEGACY, 'utf-8'));
    for (const q of bank) bankBySubject[q.subject] = (bankBySubject[q.subject] || 0) + 1;
    console.log(`[bank] loaded ${bank.length} questions from legacy questions.json`);
  } catch (e2) { console.error('[bank] FAILED to load any bank:', e2.message); }
}

const SUBJECT_NAMES = { eng:'اللغة الإنجليزية', arabic:'اللغة العربية', bio:'الأحياء', phys:'الفيزياء', chem:'الكيمياء', az_nahw:'النحو (أزهر)', math_gen:'الرياضيات', geology:'الجيولوجيا', hist:'التاريخ', geo:'الجغرافيا', french:'اللغة الفرنسية', stat_lit:'الإحصاء', german:'اللغة الألمانية', az_hadith:'الحديث (أزهر)', az_tawheed:'التوحيد (أزهر)', az_sarf:'الصرف (أزهر)', az_balagha:'البلاغة (أزهر)', az_adab:'الأدب (أزهر)', az_tafseer:'التفسير (أزهر)', az_fiqh_maliki:'الفقه المالكي (أزهر)', az_fiqh_hanafi:'الفقه الحنفي (أزهر)', az_fiqh_shafii:'الفقه الشافعي (أزهر)', az_mawareeth:'المواريث (أزهر)', az_quran:'القرآن الكريم (أزهر)', az_logic:'المنطق (أزهر)', az_glimpse:'معارف أزهرية (لمحة)' };
function countJson(rel, key){
  try { const f = fs.existsSync(path.join(DIST, rel)) ? path.join(DIST, rel) : path.join(PUBLIC, rel); const d = JSON.parse(fs.readFileSync(f, 'utf-8')); return key ? (d[key] ?? (Array.isArray(d) ? d.length : 0)) : (Array.isArray(d) ? d.length : (d.total ?? 0)); } catch { return 0; }
}
let papersModelsCount = 0, papersExamsCount = 0, papersModelsQ = 0, papersExamsQ = 0, lessonsTotal = 0, essaysTotal = 0;
try { const f = fs.existsSync(path.join(DIST, 'papers_models.json')) ? path.join(DIST, 'papers_models.json') : path.join(PUBLIC, 'papers_models.json'); const d = JSON.parse(fs.readFileSync(f, 'utf-8')); papersModelsCount = d.total_groups; papersModelsQ = d.total_questions; } catch {}
try { const f = fs.existsSync(path.join(DIST, 'papers_exams.json')) ? path.join(DIST, 'papers_exams.json') : path.join(PUBLIC, 'papers_exams.json'); const d = JSON.parse(fs.readFileSync(f, 'utf-8')); papersExamsCount = d.total_groups; papersExamsQ = d.total_questions; } catch {}
try { lessonsTotal = countJson('lessons.json', 'total'); essaysTotal = countJson('essays.json'); } catch {}

// ---------- Real ministry model exams (separate file, never mixed into the bank) ----------
const MODELS_PATH = fs.existsSync(path.join(DIST, 'model_exams.json'))
  ? path.join(DIST, 'model_exams.json')
  : path.join(PUBLIC, 'model_exams.json');
let models = [];
try {
  models = JSON.parse(fs.readFileSync(MODELS_PATH, 'utf-8')).models || [];
  const mq = models.reduce((n, m) => n + m.questions.length, 0);
  console.log(`[models] loaded ${models.length} real models, ${mq} questions`);
} catch (e) {
  console.log('[models] no model_exams.json — models section empty');
}

// ---------- Optional Postgres (Altare Connect) ----------
// If DATABASE_URL is present and `pg` is installed, create tables with
// CREATE TABLE IF NOT EXISTS only. No data is ever deleted.
// The app works fully without a database (file bank + browser localStorage).
let pgPool = null;
async function initPostgres() {
  const url = process.env.DATABASE_URL;
  if (!url) { console.log('[db] no DATABASE_URL — running in file mode'); return; }
  try {
    const { default: pg } = await import('pg');
    const ssl = process.env.PGSSLMODE === 'require' ? { rejectUnauthorized: false } : undefined;
    pgPool = new pg.Pool({ connectionString: url, ssl });
    await pgPool.query(fs.readFileSync(path.join(__dirname, 'src/db/schema.sql'), 'utf-8'));
    await pgPool.query('INSERT INTO platform_meta(key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING', ['bank_total', String(bank.length)]);
    console.log('[db] Postgres connected, schema ensured');
  } catch (e) {
    console.log('[db] Postgres unavailable, continuing in file mode:', e.message);
    pgPool = null;
  }
}

function teacherConfigured() {
  if (process.env.GEMINI_API_KEY) return 'gemini';
  if (process.env.MODEL_API_KEY) return 'meta';
  return 'none';
}

async function askGemini(message, imageBase64, subjectName) {
  const key = process.env.GEMINI_API_KEY;
  const parts = [{ text: `أنت مساعد الطالب في منصة تعليمية مصرية (ثانوية عامة وأزهر 2027). أجب من منهج مادة ${subjectName||'عامة'} فقط، ولا تخلط بمواد أخرى. اشرح بالعربية وبأسلوب بسيط وخطوة بخطوة. سؤال الطالب:\n${message}` }];
  if (imageBase64) {
    const m = imageBase64.match(/^data:(image\/[a-z]+);base64,(.+)$/);
    if (m) parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
  }
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts }] }),
  });
  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || 'لم يصل رد من المدرس الذكي، حاول مرة أخرى.';
}

async function askMeta(message, subjectName) {
  const key = process.env.MODEL_API_KEY;
  const res = await fetch('https://api.meta.ai/v1/responses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: 'muse-spark-1.0',
      input: `أنت مساعد الطالب في منصة تعليمية مصرية (ثانوية عامة وأزهر 2027). أجب من منهج مادة ${subjectName||'عامة'} فقط، ولا تخلط بمواد أخرى. اشرح بالعربية وبأسلوب بسيط وخطوة بخطوة. سؤال الطالب:\n${message}`,
    }),
  });
  if (!res.ok) throw new Error(`Meta Model API HTTP ${res.status}`);
  const data = await res.json();
  const text = data?.output_text || data?.output?.map(o => (o.content || []).map(c => c.text || '').join('')).join('') || '';
  return text || 'لم يصل رد من المدرس الذكي، حاول مرة أخرى.';
}

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (c) => { body += c; if (body.length > 5_000_000) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(body || '{}')); } catch { resolve({}); } });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const p = url.pathname;

  if (p === '/api/health') {
    return sendJson(res, 200, { ok: bank.length > 0, version: APP_VERSION, bankTotal: bank.length, subjects: bankBySubject, modelExams: models.length, modelQuestions: models.reduce((n, m) => n + m.questions.length, 0), papersModels: papersModelsCount, papersModelsQuestions: papersModelsQ, papersExams: papersExamsCount, papersExamsQuestions: papersExamsQ, lessonsTotal, essaysTotal, db: pgPool ? 'postgres' : 'file', teacher: teacherConfigured() });
  }
  if (p === '/api/bank') {
    return sendJson(res, 200, { total: bank.length, subjects: bankBySubject });
  }
  if (p === '/api/teacher' && req.method === 'POST') {
    const body = await readBody(req);
    const message = String(body.message || '').slice(0, 4000);
    const subjectName = SUBJECT_NAMES[body.subject] || 'عامة';
    if (!message && !body.imageBase64) return sendJson(res, 400, { ok: false, error: 'اكتب سؤالك أولاً.' });
    try {
      let reply;
      if (process.env.GEMINI_API_KEY) reply = await askGemini(message || 'اشرح هذا السؤال من الصورة.', body.imageBase64, subjectName);
      else if (process.env.MODEL_API_KEY) reply = await askMeta(message || 'اشرح هذا السؤال.', subjectName);
      else return sendJson(res, 200, { ok: false, noKey: true, reply: 'مساعد الطالب غير مفعّل بعد: لم يتم ضبط مفتاح ذكاء اصطناعي على الخادم. أضف GEMINI_API_KEY أو MODEL_API_KEY في Secrets من لوحة Altare ثم أعد النشر. ملاحظة: نص الكتاب لسه مجاش، فالإجابات من المنهج العام لمادة ' + subjectName + '.' });
      return sendJson(res, 200, { ok: true, reply });
    } catch (e) {
      return sendJson(res, 200, { ok: false, reply: 'تعذر الوصول للمدرس الذكي الآن، تأكد من مفتاح الـ API في Secrets وحاول مرة أخرى.' });
    }
  }

  // Static files from dist/ (built by `npm run build`)
  let filePath = p === '/' ? 'index.html' : p.replace(/^\/+/, '');
  filePath = path.join(DIST, decodeURIComponent(filePath));
  if (!filePath.startsWith(DIST)) return sendJson(res, 403, { ok: false });
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
  if (!fs.existsSync(filePath)) filePath = path.join(DIST, 'index.html'); // SPA fallback
  // Cache policy (Dec 2026 fix): index.html is NEVER cached, so a phone can
  // never serve a stale app after a deploy. Versioned assets (?v=...) are
  // immutable for a year; unversioned assets are not cached. Bank shards
  // are fetched with ?v= too, so a shard the phone already downloaded is
  // reused on the next visit instead of re-downloaded.
  const isHtml = filePath.endsWith('.html') || p === '/';
  const cacheControl = isHtml ? 'no-cache, no-store, must-revalidate'
    : url.searchParams.has('v') ? 'public, max-age=31536000, immutable' : 'no-cache';
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream', 'Cache-Control': cacheControl });
  fs.createReadStream(filePath).pipe(res);
});

await initPostgres();
server.listen(PORT, HOST, () => console.log(`[amalqa] listening on http://${HOST}:${PORT} — bank ${bank.length} questions`));
