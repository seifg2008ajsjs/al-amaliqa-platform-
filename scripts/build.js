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
if (pm.total_groups !== 61 || pe.total_groups !== 67) console.warn('[build] WARNING: expected 61 model papers / 67 exam papers');
if (es.length !== 3194 || vc.length !== 1160) console.warn('[build] WARNING: expected 3194 essays / 1160 vocab words');
if (mj.models.length !== 19 || mq !== 874) console.warn(`[build] WARNING: expected 19 models / 874 questions, found ${mj.models.length} / ${mq}`);
