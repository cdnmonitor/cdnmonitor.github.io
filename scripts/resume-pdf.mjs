/**
 * Writes `public/resume.pdf` from the built `/resume/` page.
 *
 * The résumé has no second source: `/resume/` reads the content collections,
 * and this script prints that page with the site's own @media print rules, so
 * the PDF and the page cannot say different things. Chrome is found from
 * CHROME_PATH, a system chromium/chrome, or the Playwright browser cache.
 *
 *   1. astro build
 *   2. serve dist/ on a loopback port
 *   3. print /resume/ to PDF, Letter, margins from @page in global.css
 *   4. write it to public/ (so the next build copies it) and dist/
 *
 * Run it whenever the résumé's content changes, then commit the PDF with the
 * change — a stale PDF is worse than none. `pnpm resume`
 */
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { copyFile, mkdir, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(root, 'dist');
const PORT = Number(process.env.PDF_PORT || 4398);
const TMP = join(root, '.resume.pdf');
const PUBLIC_PDF = join(root, 'public', 'resume.pdf');
const DIST_PDF = join(DIST, 'resume.pdf');
const TARGET = '/resume/';

/* ---------- helpers ---------- */

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json',
};

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;

  for (const p of [
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/snap/bin/chromium',
  ]) {
    if (existsSync(p)) return p;
  }

  const cache = join(homedir(), '.cache', 'ms-playwright');
  if (existsSync(cache)) {
    const builds = readdirSync(cache)
      .filter((n) => n.startsWith('chromium-'))
      .sort()
      .reverse();
    for (const build of builds) {
      for (const rel of ['chrome-linux64/chrome', 'chrome-linux/chrome']) {
        const candidate = join(cache, build, rel);
        if (existsSync(candidate)) return candidate;
      }
    }
  }

  throw new Error('No Chrome/Chromium found. Set CHROME_PATH to an executable.');
}

/** Minimal static file server for dist/, with directory -> index.html. */
function serve(dir) {
  const server = createServer((req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    let file = join(dir, url);
    try {
      if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
      if (!existsSync(file)) {
        res.writeHead(404);
        return res.end('not found');
      }
      res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
      res.end(readFileSync(file));
    } catch (error) {
      res.writeHead(500);
      res.end(String(error));
    }
  });
  return new Promise((ok) => server.listen(PORT, '127.0.0.1', () => ok(server)));
}

/* ---------- 1. build ---------- */
console.log('resume: building site…');
const build = spawnSync('pnpm', ['exec', 'astro', 'build'], { cwd: root, stdio: 'inherit' });
if (build.status !== 0) throw new Error('astro build failed');

/* A failed run must not leave yesterday's résumé sitting there looking current. */
for (const dest of [PUBLIC_PDF, DIST_PDF]) await rm(dest, { force: true });

/* ---------- 2. serve ---------- */
const server = await serve(DIST);

/* ---------- 3. print ---------- */
const chrome = findChrome();
const target = `http://127.0.0.1:${PORT}${TARGET}`;
console.log(`resume: printing ${target}`);
console.log(`resume: chrome ${chrome}`);

await new Promise((ok, fail) => {
  const child = spawn(
    chrome,
    [
      '--headless',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      '--no-margins', // the margin comes from @page in global.css
      '--virtual-time-budget=15000',
      `--print-to-pdf=${TMP}`,
      target,
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] }
  );

  let stderr = '';
  child.stderr?.on('data', (chunk) => (stderr += chunk));
  child.on('error', fail);
  child.on('exit', (code) => {
    if (code === 0) return ok();
    fail(new Error(`chrome exited ${code}\n${stderr}`));
  });
});

/* ---------- 4. publish ---------- */
await mkdir(join(root, 'public'), { recursive: true });
await mkdir(DIST, { recursive: true });
for (const dest of [PUBLIC_PDF, DIST_PDF]) await copyFile(TMP, dest);
await rm(TMP, { force: true });
server.close();

const bytes = statSync(PUBLIC_PDF).size;
console.log(`resume: wrote public/resume.pdf (${(bytes / 1024).toFixed(1)} KB)`);
console.log('resume: commit it with the content change it was made from');
