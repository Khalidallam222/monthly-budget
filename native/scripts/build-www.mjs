// Copies the website from the repo root into www/ for the Android app, and loads
// Capacitor's core script first so the page can reach the native plugins.
// The page is the same file the site serves; it detects the app at runtime.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..'), out = join(here, '..', 'www');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ['icon-192.png', 'icon-512.png', 'manifest.webmanifest']) cpSync(join(root, f), join(out, f));
cpSync(join(here, '..', 'node_modules', '@capacitor', 'core', 'dist', 'capacitor.js'), join(out, 'capacitor.js'));
const html = readFileSync(join(root, 'index.html'), 'utf8');
const i = html.indexOf('<script>');
if (i < 0) throw new Error('index.html has no <script> tag');
writeFileSync(join(out, 'index.html'), html.slice(0, i) + '<script src="capacitor.js"></script>\n' + html.slice(i));
console.log('www/ ready');
