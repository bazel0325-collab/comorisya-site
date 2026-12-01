/**
 * ダブルクリックで開ける静的プレビューを comorisya-preview/ に作る。
 * - 通常のビルド結果（/service/ などの絶対パス）を、相対パス（service.html など）に書き換える
 * - サーバーなしで index.html を開いても、4ページの行き来・画像・動きが確認できる
 * 使い方: npm run build:preview
 */
import { execSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TMP = '.preview-tmp';
const OUT = 'comorisya-preview';
const pages = { '/': 'index.html', '/service/': 'service.html', '/company/': 'company.html', '/contact/': 'contact.html' };

rmSync(TMP, { recursive: true, force: true });
execSync(`npx astro build --base / --outDir ${TMP}`, { stdio: 'inherit' });

// service/index.html → service.html（すべてのページを同じ階層に置く）
for (const [path, file] of Object.entries(pages)) {
  if (path === '/') continue;
  const dir = join(TMP, path);
  renameSync(join(dir, 'index.html'), join(TMP, file));
  rmSync(dir, { recursive: true });
}
// 「_」で始まるフォルダ名は環境によって扱いにくいので assets に変える
if (existsSync(join(TMP, '_astro'))) renameSync(join(TMP, '_astro'), join(TMP, 'assets'));

// href / src / content の絶対パスを相対パスに書き換える
const toRelative = (url) => {
  const [path, hash] = url.split('#');
  let rel;
  if (path in pages) rel = pages[path];
  else if (path.startsWith('/_astro/')) rel = 'assets/' + path.slice('/_astro/'.length);
  else rel = path.slice(1);
  return hash ? `${rel}#${hash}` : rel;
};
for (const file of readdirSync(TMP).filter((f) => f.endsWith('.html'))) {
  const p = join(TMP, file);
  const html = readFileSync(p, 'utf8').replace(
    /(href|src|content)=(["'])(\/[^"']*)\2/g,
    (_, attr, q, url) => `${attr}=${q}${toRelative(url)}${q}`,
  );
  writeFileSync(p, html);
}

rmSync(OUT, { recursive: true, force: true });
cpSync(TMP, OUT, { recursive: true });
rmSync(TMP, { recursive: true, force: true });
console.log(`\n✓ ${OUT}/index.html をダブルクリックで開けます`);
