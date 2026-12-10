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
const q = JSON.parse(fs.readFileSync(path.join(dist, 'questions.json'), 'utf-8'));
console.log(`[build] copied public/ to dist/ — ${q.length} questions bundled`);
if (q.length !== 10404) console.warn(`[build] WARNING: expected 10404 questions, found ${q.length}`);
const mj = JSON.parse(fs.readFileSync(path.join(dist, 'model_exams.json'), 'utf-8'));
const mq = mj.models.reduce((n, m) => n + m.questions.length, 0);
console.log(`[build] model exams bundled: ${mj.models.length} models, ${mq} questions`);
if (mj.models.length !== 19 || mq !== 874) console.warn(`[build] WARNING: expected 19 models / 874 questions, found ${mj.models.length} / ${mq}`);
