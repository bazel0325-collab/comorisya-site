# 木守舎（KOMORISHA）コーポレートサイト

静岡の注文住宅会社「木守舎」（架空・営業用サンプル）のコーポレートサイト。
HOME / SERVICE / COMPANY / CONTACT の4ページ。社名・住所・電話・数値はすべてダミーです。

- フレームワーク: [Astro](https://astro.build/) + Tailwind CSS v4（静的サイト）
- デザイン資料: `docs/design_handoff/`（README / DESIGN.md / CONTENTS.md / design/*.dc.html）

## コマンド

```sh
npm install
npm run dev      # 開発サーバー http://localhost:4321
npm run build    # dist/ に静的ファイルを出力
npm run preview  # ビルド結果の確認
npm run check    # 型チェック
npm run build:preview  # comorisya-preview/ にダブルクリックで開ける版を作る
npm run images   # public/images/ の JPG・PNG を WebP に変換（写真を差し替えたとき）
```

**公開**：GitHub Pages（`https://bazel0325-collab.github.io/comorisya-site/`）。このブランチに push すると `.github/workflows/deploy.yml` が自動で公開する。

**サイトをすぐ見たいとき**：GitHub から ZIP をダウンロードし、`comorisya-preview/index.html` をダブルクリックするとブラウザで開けます（フォント読み込みのためインターネット接続が必要）。

## 構成

```
src/
  styles/global.css        デザイントークン（@theme）＝ Tailwind の設定
  data/site.ts             文言・会社情報（営業先ごとの差し替えはここ）
  layouts/BaseLayout.astro head・ヘッダー・メニュー・フッター・スマホ固定ボタン
  components/
    Header / MenuOverlay / Footer / ContactBand / MobileCta   共通
    Logo / Button / SectionHeading / PageTitle / OverlapPhotos 部品
    HeroCarousel / WorksMarquee / Philosophy                   HOME
    FlowSteps / Faq                                            SERVICE
    HistoryTimeline                                            COMPANY
    ContactForm                                                CONTACT
  scripts/common.ts        メニュー開閉・スクロール表示・スマホ固定ボタン
  pages/                   index / service / company / contact
public/images/             写真（AI生成・差し替え前提）
```

## デザイントークン（Tailwind クラス名）

| 役割 | クラス | 値 |
|---|---|---|
| Background | `bg-cream` / `text-cream` | `#F6F2EA` |
| Surface | `bg-surface` | `#E9DFCC` |
| Primary Dark | `bg-dark` | `#7A5F40` |
| Text Main | `text-ink` / `bg-ink` | `#2B2926`（hover `ink-hover`） |
| Text Muted | `text-muted` | `#6B6760` |
| Accent（線のみ） | `bg-accent` / `border-accent` | `#B08D62` |
| Border | `border-line` | `#D6CBB5` |
| Error | `text-error` | `#A5503A` |
| フォント | `font-mincho` / `font-serif` / `font-en` | Shippori Mincho / Noto Serif JP / Cormorant Garamond |
| 余白 | `p-section` `p-gutter` `pl-indent`（`-sp` はスマホ用） | 128 / 64 / 128px（72 / 20px） |
| イージング | `ease-wood` | `cubic-bezier(0.22,0.61,0.36,1)` |

※ Tailwind v4 では `tailwind.config.js` の代わりに CSS の `@theme` で設定します。

## レスポンシブ

DESIGN.md §6 のブレイクポイント（〜639 / 640–1023 / 1024px〜）を Tailwind の `sm` / `lg` で、
デザインファイルの PC 幅 1280px の数値は `xl` で再現しています。1280px より広い画面では中央寄せ。

## 未実装・差し替えが必要な箇所

- お問い合わせフォームは入力チェックと完了画面のみで、**実際には送信されません**。
- プライバシーポリシー・お知らせ一覧・Instagram のリンク先は `#`（ページなし）。
- アクセスの地図は表示枠のみ（住所がダミーのため）。`src/pages/company.astro` のコメントに Google マップ埋め込み手順あり。
- サンプルのため `<meta name="robots" content="noindex">` を入れています。公開時は削除してください。
