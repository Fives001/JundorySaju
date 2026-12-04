// Copies the static site from src/ into dist/ (plain HTML/CSS/JS, no bundler needed).
import { cpSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, 'dist');

if (existsSync(out)) rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const pages = readdirSync(out).filter((f) => f.endsWith('.html'));
if (!pages.includes('index.html')) {
  console.error('build failed: index.html missing');
  process.exit(1);
}
console.log(`built ${pages.length} pages into dist/: ${pages.join(', ')}`);
