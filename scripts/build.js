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
if (q.length !== 10369) console.warn(`[build] WARNING: expected 10369 questions, found ${q.length}`);
