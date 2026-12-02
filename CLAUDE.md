# CLAUDE.md

木守舎（KOMORISHA）コーポレートサイトの作業ルール。Claude はこのリポジトリで作業する前に必ず読むこと。

## このサイトについて

- 静岡の注文住宅会社「木守舎」（**架空**）のコーポレートサイト。HOME / SERVICE / COMPANY / CONTACT の4ページ。
- 目的は**営業用のお手本**。工務店・建築会社に見せる提案書への添付や、Instagram の参考投稿に使う。公開を前提にしていない（`noindex` を入れている）。
- 営業先ごとに、社名・ロゴ・コピー・配色・写真・強み3本柱・会社情報・代表メッセージ・沿革・対応エリアを差し替えて使う想定。差し替えやすさを崩さないこと。
- 社名・住所・電話・数値・人物はすべてダミー。実在の会社や性能（断熱等級・耐震等級・保証年数など）を示す表現は書かない。必要なら「（例）」「（ダミー）」と明記する。

## 仕様書（docs/design_handoff/）と優先順位

| ファイル | 役割 |
|---|---|
| `design/*.dc.html` | 見た目と動きの正（PC 幅 1280px で作成）。ブラウザでは開けない（プレビュー用ランタイムを除いている）。インラインスタイルと末尾の `class Component` を読んで参照する |
| `CONTENTS.md` | 文言の正 |
| `DESIGN.md` | 見た目の仕様（色・書体・余白・コンポーネント・モーション・レスポンシブ・アクセシビリティ） |
| `README.md` | 上記の要約とデザイントークン |

- **design/*.dc.html と CONTENTS.md・DESIGN.md が食い違う場合は design 側を優先する**（ユーザーと調整済み）。
  - 例: HOME に「家づくりの流れ」「会社概要の抜粋」は置かない／ヘッダーは固定しない／PHILOSOPHY の背景は写真のぼかしではなくグラデーションのぼかし。
- **ユーザー指示で design から変更済みの箇所**（design に戻さないこと）
  - HOME のヒーローカルーセル：4秒ごとに切り替え（design は5秒）。切り替えは「奥行きスライド」（次の写真が右から滑り込み、中の写真は少し遅れて動く。前の写真は少し奥へ下がって暗くなる）。ユーザーが3案から選んだ案C。design はフェード＋縮小。
  - ページ上部の英語装飾見出し（Where the Forest Becomes Home. など）：1文字ずつ下から浮かびながら現れる（`DisplayText` コンポーネント。design はフェードのみ）。
  - HOME のヒーロー写真の大きさ：PC は画面の高さに合わせて `clamp(560px, 100svh - 200px, 780px)`（design は 520px 固定）、タブレットは 4:3。スマホは design どおり（左右に余白あり）。
- **five-web-design-skills（ユーザー提供のスキル）を反映済み**（design より優先）
  - 余白は **8の倍数** にそろえる（Tailwind の数値クラスは偶数＝8px刻み。`gap-3`・`py-5`・`[18px]` のような値は使わない）。点や線の位置合わせなど、部品の形を合わせる値だけは例外。スマホの左右余白（`gutter-sp`）は 24px。
  - HOME の最後にもお問い合わせ誘導帯を置く。
  - スクロール中の固定「お問い合わせ」ボタンは全画面幅で出す（スマホは画面下に横幅いっぱい、タブレット・PC は右下に小さく）。CONTACT ページとフッター付近では出さない。
- **ヒーローカルーセルに一時停止ボタンは付けない**（ユーザー判断）。マウスを乗せる・キーボードで操作すると止まる動きは残す。
- design にもない要素（1024〜1279px の見せ方、スマホのレイアウトなど）は DESIGN.md に沿って作る。仕様にない要素を足すときは、事前にユーザーに確認するか、デザインシステムに沿って作ったうえで「推定」と伝える。

## コマンド

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に静的ファイルを出力
npm run preview
npm run check    # astro check（型チェック）
npm run build:preview  # comorisya-preview/ にダブルクリックで開ける版を作る
npm run images   # public/images/ の JPG・PNG を WebP に変換（写真を差し替えたとき）
```

変更後は最低でも `npm run build` と `npm run check` を通す。サイトの見た目・文言・動きを変えたら `npm run build:preview` も実行し、`comorisya-preview/` を一緒にコミットする（ユーザーは GitHub の ZIP からこのフォルダの `index.html` を開いて確認する）。`comorisya-preview/` は自動生成なので直接編集しない。見た目を変えたら 375 / 768 / 1024 / 1280px で表示を確認し、横スクロールが出ないこと（`scrollWidth` が画面幅と一致すること）を確かめる。

## 公開（GitHub Pages）

- 公開先は GitHub Pages：`https://bazel0325-collab.github.io/comorisya-site/`。`.github/workflows/deploy.yml` が、このブランチへの push のたびにビルドして公開する。
- サイトはリポジトリ名の下（`/comorisya-site/`）に置かれるため、**サイト内のリンク・画像のパスは必ず `withBase()`（`src/lib/url.ts`）を通す**。`href="/service/"` や `'/images/x.webp'` を直接書くと公開先でリンク切れになる。
- 公開先やリポジトリ名を変えたら `astro.config.mjs` の `site` と `base` も変える（独自ドメインなら `base: '/'`）。
- ダブルクリック版（`comorisya-preview/`）はベースパスなしでビルドしている（`tools/build-static-preview.mjs`）。

## 技術構成

- Astro（静的サイト）＋ Tailwind CSS v4（`@tailwindcss/vite`）。UI ライブラリや JS フレームワークは使わない。動きは素の TypeScript（Astro の `<script>`）で書く。
- Tailwind v4 のため `tailwind.config.js` は無い。**デザイントークンは `src/styles/global.css` の `@theme` に登録**し、コンポーネントでは Tailwind のクラスとして使う。

```
src/
  styles/global.css        デザイントークン（@theme）・共通ユーティリティ
  data/site.ts             文言・会社情報（差し替えはここに集約）
  layouts/BaseLayout.astro head・ヘッダー・全画面メニュー・フッター・固定お問い合わせボタン
  components/              共通: Header / MenuOverlay / ContactBand / Footer / MobileCta
                           部品: Logo / Button / SectionHeading / PageTitle / OverlapPhotos
                           ページ専用: HeroCarousel / WorksMarquee / Philosophy（HOME）
                                       FlowSteps / Faq（SERVICE）/ HistoryTimeline（COMPANY）/ ContactForm（CONTACT）
  scripts/common.ts        メニュー開閉・スクロール表示・固定お問い合わせボタン
  pages/                   index / service / company / contact
public/images/             写真（AI 生成・差し替え前提）。WebP。差し替えは JPG/PNG を置いて npm run images
public/og.jpg              SNS のサムネイル（npm run images が slide-1 から作る）
src/lib/url.ts             withBase()：公開先のベースパスを付ける
```

## コーディングのルール

- **文言・会社情報は `src/data/site.ts` に置く**。ページに直接書くのは、改行位置を細かく指定する本文だけにする。
- **見出し・FAQ の質問の改行位置は「｜」で区切る**（例: `'静岡の森の木を、｜住まいに。'`）。`Phrase` コンポーネントが区切りごとにまとめ、スマホで意味の途中で改行されるのを防ぐ。PC で1行に収まる場合は見た目に影響しない。
- **色・フォントをハードコードしない**。下のトークンのクラスを使う。新しい値が必要ならまず `@theme` に足す。
- 共通部品（ヘッダー・メニュー・誘導帯・フッター・主ボタン・セクション見出し）は既存のコンポーネントを使い、ページごとに作り直さない。
- 既存の書き方に合わせる：コメントは日本語で短く、クラスは Tailwind の任意値（`text-[15px]` など）も許容。

### デザイントークン（クラス名）

| 役割 | クラス | 値 | 注意 |
|---|---|---|---|
| Background | `bg-cream` / `text-cream` | `#F6F2EA` | 写真上の文字にも使う |
| Surface | `bg-surface` | `#E9DFCC` | セクション切り替え・カード |
| Primary Dark | `bg-dark` | `#7A5F40` | フッター |
| Text Main | `text-ink` / `bg-ink` | `#2B2926` | 主ボタン。hover は `ink-hover`（`#45413c`） |
| Text Muted | `text-muted` | `#6B6760` | **Surface の上では使わない**（コントラスト不足） |
| Accent | `bg-accent` / `border-accent` / `decoration-accent` | `#B08D62` | **線・下線・装飾のみ。文字色に使わない**。面積は1画面の5%以下 |
| Border | `border-line` | `#D6CBB5` | |
| Error | `text-error` / `border-error` | `#A5503A` | フォームのエラーのみ |
| Overlay / Glass | `bg-overlay` / `bg-glass` | `rgba(30,24,18,.35)` / `rgba(60,50,40,.55)` | Glass は `backdrop-blur-[8px]` と組み合わせる |
| 日本語見出し | `font-mincho` | Shippori Mincho 500/600 | |
| 本文 | `font-serif` | Noto Serif JP 400/500 | |
| 英語見出し・ラベル・数字 | `font-en` | Cormorant Garamond 500/600 | |
| 余白 | `p-section` / `p-gutter` / `pl-indent` | 128 / 64 / 128px | スマホは `*-section-sp`（72px）・`*-gutter-sp`（24px）。余白は8の倍数のみ |
| 角丸 | `rounded-ui` | 2px | ボタン・ナビのみ |
| イージング | `ease-wood` | `cubic-bezier(0.22,0.61,0.36,1)` | |

共通ユーティリティ: `wrap`（最大幅 1280px・中央寄せ）、`accent-line`（120×3px）、`label-en`（英語ラベル 15px ls .2em）、`prose-body`（本文 16px/2.2 ls .08em、スマホ 15px）、`link-under`（Accent の下線）、`br-pc`（1280px 以上でだけ効く改行）。

### デザインの決まりごと

- **純白（#FFF）・純黒（#000）は使わない**。写真は角丸・影・枠なし。
- 強弱は太字ではなくサイズ差と余白でつける。英語の小さい文字はウェイト 500 以上。
- 日本語は1行20〜30文字で、意味の切れ目で改行する（PC 用の改行は `<br class="br-pc" />`）。
- 余白は迷ったら広く取る。装飾は足さず、細い線・写真・余白で見せる。
- 原色・ネオン・強いグラデーション、「今だけ！」のようなセール表現は使わない。
- 写真の上に文字を置くときは必ず暗幕かグラデーションを重ねる。

### レスポンシブ（DESIGN.md §6）

- ブレイクポイント: スマホ 〜639px／タブレット `sm`（640〜1023px）／PC `lg`（1024px〜）。design の 1280px の数値は `xl` で再現する。
- モバイルファーストで書く。スマホでは中央ナビを隠しハンバーガーだけ残す、文章→写真の縦並び（重ね写真の重なりは残す）、3つの円・流れ図・沿革は縦並び、セクション余白は 72px。
- タップできる要素は高さ 48px 以上、電話番号は `tel:` リンクにする。
- スクロール開始後に「お問い合わせ」固定ボタンを表示（スマホは画面下に横幅いっぱい、タブレット・PC は右下。フッター付近で非表示、CONTACT ページでは出さない）。

### 動き

- ゆっくり・小さく・なめらかに。同時に動く要素は画面内で3つまで。
- スクロールで現れる要素は `data-reveal`（下から16px・0.8s・一度だけ）。順番にずらすときは `style="--reveal-delay:.15s"`。
- `prefers-reduced-motion` では自動で動くもの（カルーセル・写真帯）を止め、アニメーションを無効にする。新しい動きを足すときも必ず対応する。

### アクセシビリティ

- 文字と背景のコントラストは 4.5:1 以上。
- 画像には必ず `alt`。装飾だけの要素は `aria-hidden="true"`。
- フォーカスリングを消さない（`:focus-visible` を `global.css` で定義済み）。メニュー・FAQ・フォームはキーボードで操作できる状態を保つ。

## やってはいけないこと／確認が必要なこと

- **お問い合わせフォームに実際の送信機能を付けない**（入力チェックと完了画面のみ）。付ける場合は送信先（Formspree などの外部サービス、メール、自前サーバー）をユーザーに確認してから。
- プライバシーポリシー・お知らせ一覧・Instagram のリンク先は `#` のまま（ページが無い）。ページを足す場合はユーザーに確認する。
- アクセスの地図は表示枠のみ。Google マップの埋め込みは、実在の住所に差し替えるときに行う（`src/pages/company.astro` のコメント参照）。
- 公開するときは `BaseLayout.astro` の `<meta name="robots" content="noindex, nofollow">` を外す。
- **サイト内に「SAMPLE」表記は入れない**（ユーザー判断）。そのため、お客様の声・レビューなどの社会的証明も置かない（架空の声を本物に見せることになるため）。
- 社名「木守舎」は実在の会社と重なる可能性があるため、実案件で使う前に重複確認が必要。
