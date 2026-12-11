import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const src = path.join(root, 'public');
const dist = path.join(root, 'dist');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(src, dist, { recursive: true });
const idx = JSON.parse(fs.readFileSync(path.join(dist, 'bank', 'index.json'), 'utf-8'));
let total = 0;
for (const sh of idx.shards) {
  const arr = JSON.parse(fs.readFileSync(path.join(dist, sh.file), 'utf-8'));
  if (arr.length !== sh.count) console.warn(`[build] WARNING: shard ${sh.file} expected ${sh.count}, found ${arr.length}`);
  total += arr.length;
}
console.log(`[build] copied public/ to dist/ — ${total} questions bundled in ${idx.shards.length} subject shards`);
if (total !== 120383 || idx.total !== 120383) console.warn(`[build] WARNING: expected 120383 questions, found ${total} (index ${idx.total})`);
const mj = JSON.parse(fs.readFileSync(path.join(dist, 'model_exams.json'), 'utf-8'));
const mq = mj.models.reduce((n, m) => n + m.questions.length, 0);
console.log(`[build] model exams bundled: ${mj.models.length} models, ${mq} questions`);
const pm = JSON.parse(fs.readFileSync(path.join(dist, 'papers_models.json'), 'utf-8'));
const pe = JSON.parse(fs.readFileSync(path.join(dist, 'papers_exams.json'), 'utf-8'));
const ls = JSON.parse(fs.readFileSync(path.join(dist, 'lessons.json'), 'utf-8'));
const es = JSON.parse(fs.readFileSync(path.join(dist, 'essays.json'), 'utf-8'));
const vc = JSON.parse(fs.readFileSync(path.join(dist, 'vocab.json'), 'utf-8'));
console.log(`[build] paper models: ${pm.total_groups} papers, ${pm.total_questions} questions; past exams: ${pe.total_groups} papers, ${pe.total_questions} questions; lessons: ${ls.total}; essays: ${es.length}; vocab: ${vc.length}`);
// Models / past exams are INTENTIONALLY empty since 2026-12-11 — the old
// generated/paper models were removed and the sections show an honest
// empty state until Seif sends the new model/past-exam files for cropping.
// Do NOT warn about 0 here; warn only if a file is malformed.
if (es.length !== 3194 || vc.length !== 1160) console.warn('[build] WARNING: expected 3194 essays / 1160 vocab words');
if (mj.models.length === 0 && mq === 0) console.log('[build] model exams intentionally empty (0 models) — awaiting new files from Seif');
if (pm.total_groups === 0 && pe.total_groups === 0) console.log('[build] paper models / past exams intentionally empty (0 papers) — awaiting new files from Seif');
