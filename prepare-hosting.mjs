import { cpSync, mkdirSync, rmSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, '.firebase-hosting-public');
const files = ['index.html', 'style.css', 'app.js', 'firebase-account.js', 'firebase-config.js', 'progress-core.mjs', 'favicon.svg', 'icon.png', 'manifest.webmanifest'];
const data = JSON.parse(readFileSync(join(root, 'assets/data.json'), 'utf8'));
if (data.verses.length !== 404 || data.scenes.length !== 145) throw new Error('Incomplete study dataset');
if (readdirSync(join(root, 'assets/images'), { withFileTypes: true }).filter(f => f.isFile()).length !== 145) throw new Error('Incomplete image dataset');
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const file of files) cpSync(join(root, file), join(output, file));
mkdirSync(join(output, 'assets'), { recursive: true });
cpSync(join(root, 'assets/data.json'), join(output, 'assets/data.json'));
cpSync(join(root, 'assets/images'), join(output, 'assets/images'), { recursive: true });
console.log('Prepared 155 public files: 404 verses, 145 illustrations, web app and data.');
