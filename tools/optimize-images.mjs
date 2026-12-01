/**
 * public/images/ の JPG・PNG を軽い WebP に変換する（変換後、元のファイルは削除）。
 * 写真を差し替えるときは、JPG/PNG を public/images/ に置いてから `npm run images` を実行し、
 * src 内の参照を「.webp」に書き換える。
 * - 長辺は最大 1920px に縮小（それより小さい写真はそのまま）。
 *   画面上で小さく表示する写真は、表示サイズ（高解像度画面の2倍強）に合わせてさらに縮める
 * - 画質 72（見た目をほぼ保ったまま軽くなる値）
 * - SNS のサムネイル用に、slide-1 から og.jpg（1200×630）も作る
 */
import { readdirSync, statSync, unlinkSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const DIR = 'public/images';
// ファイル名の先頭ごとの最大幅（表示幅 × 約2.5）。当てはまらない写真は 1920px
const MAX_WIDTH = { 'works-': 1000, 'philosophy-': 800 };
const maxWidth = (name) => Object.entries(MAX_WIDTH).find(([k]) => name.startsWith(k))?.[1] ?? 1920;
const files = readdirSync(DIR).filter((f) => /\.(jpe?g|png)$/i.test(f));
if (!files.length) console.log('変換する JPG / PNG はありません');
let before = 0;
let after = 0;
for (const f of files) {
  const src = join(DIR, f);
  const out = join(DIR, `${parse(f).name}.webp`);
  if (f.startsWith('slide-1')) {
    await sharp(src).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile('public/og.jpg');
  }
  const w = maxWidth(f);
  await sharp(src)
    .resize({ width: w, height: 1920, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(out);
  before += statSync(src).size;
  after += statSync(out).size;
  unlinkSync(src);
  console.log(`${f} → ${parse(out).base}`);
}
if (files.length) {
  const mb = (n) => (n / 1024 / 1024).toFixed(2);
  console.log(`\n合計 ${mb(before)}MB → ${mb(after)}MB（${Math.round((1 - after / before) * 100)}% 軽量化）`);
}
