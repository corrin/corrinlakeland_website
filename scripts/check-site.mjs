// Checks the built site in dist/: every address in legacy-urls.txt (published
// links that other sites point at) exists, and every internal link resolves.
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const resolves = (path) => {
  const file = join('dist', decodeURIComponent(path));
  return existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html')));
};

const problems = readFileSync('scripts/legacy-urls.txt', 'utf8')
  .split('\n')
  .filter((path) => path && !resolves(path))
  .map((path) => `legacy URL missing: ${path}`);

const pages = globSync('dist/**/*.html');
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!url.startsWith('//') && !resolves(url)) problems.push(`${page}: broken link ${url}`);
  }
  if (/(href|src|poster)=\"[^\"]*(squarespace(-cdn)?\.com|sqspcdn)/.test(html)) problems.push(`${page}: refers to Squarespace`);
}

if (!pages.length) problems.push('dist/ has no pages; run the build first');
problems.forEach((problem) => console.error(problem));
console.log(`${pages.length} pages checked, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
