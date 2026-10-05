# Handoff: 木守舎（KOMORISHA）コーポレートサイト 4ページ

## Overview
静岡の注文住宅会社「木守舎」（架空・営業用サンプル）のコーポレートサイト。HOME / SERVICE / COMPANY / CONTACT の4ページ。目的は問い合わせ・見積り依頼の獲得。社名・住所・電話・数値はすべてダミー。

## About the Design Files
`design/` 内の `.dc.html` は **HTMLで作ったデザインリファレンス**（見た目と挙動のプロトタイプ）であり、そのまま本番に使うコードではない。これらを対象プロジェクトの環境で再実装すること。環境が未定なら **Astro + Tailwind CSS**（静的サイト）または Next.js を推奨。
- 各 `.dc.html` はブラウザで直接開ける（同フォルダの `support.js` が必要）。スタイルはすべてインライン、`{{ }}` はテンプレート変数、ファイル末尾の `class Component` に状態とデータがある。
- `CONTENTS.md` = 文言の正、`DESIGN.md` = 見た目の仕様。デザインファイルとの差異がある場合は **デザインファイルを優先**（ユーザーと調整済み）。

## Fidelity
**High-fidelity。** 色・書体・余白・動きは確定。PC幅1280pxで設計（ページ幅は1280px固定で作成）。本実装ではレスポンシブ化が必要（DESIGN.md §6 参照：〜639px / 640–1023px / 1024px〜）。

## Design Tokens
| 役割 | 値 |
|---|---|
| Background | `#F6F2EA` |
| Surface | `#E9DFCC` |
| Primary Dark（フッター） | `#7A5F40` |
| Text Main / 主ボタン | `#2B2926`（hover `#45413c`） |
| Text Muted | `#6B6760`（Surface上では使わない） |
| Accent（線・下線のみ、文字不可） | `#B08D62` |
| Border | `#D6CBB5` |
| Error | `#A5503A` |
| Overlay | `rgba(30,24,18,.35)`／写真上テキストは左→右グラデ `.72→.15` |
| Glass | `rgba(60,50,40,.55)` + `backdrop-filter: blur(8px)` |

- 純白・純黒は使わない。角丸は `2px`（ボタン・ナビ）、写真は角丸・影なし。
- **Fonts (Google Fonts)**: `Shippori Mincho` 500/600（日本語見出し）、`Noto Serif JP` 400/500（本文）、`Cormorant Garamond` 500/600（英語見出し・ラベル・数字）
- **Type**: ページ英語装飾見出し 86px/1 Cormorant 500 `#E9DFCC` / h1 48–54px Shippori / h2 32px/1.5 ls .08em / h3 19–22px / 本文 16px/2.2 ls .08em / ラベル 15px Cormorant 600 ls .2em / キャプション 13px
- **Spacing**: 8pxグリッド。セクション上下 128px、ヘッダー左右 64px、本文ブロック左端 128px。
- **アクセントライン**: 幅120px × 高さ3px `#B08D62`、セクションラベルの上。
- **Easing**: `cubic-bezier(0.22,0.61,0.36,1)`。`prefers-reduced-motion` で全アニメ停止。

## 共通コンポーネント
- **Header**: padding 32px 64px。左ロゴ（SVG線画36px＋「木守舎」20px＋「KOMORISHA」10px ls .35em）、中央ナビ（背景 `#E9DFCC` 角丸2px padding 4px、項目 padding 10px 24px、Cormorant 600 15px ls .12em、現在ページは背景 `#2B2926`/文字 `#F6F2EA`、hover 背景 `#F6F2EA`）、右に「見積り・相談」ボタン＋38pxハンバーガー。
- **全画面メニュー**: 背景 `#F6F2EA`、フェード0.4s。左に Home/Service/Company/Contact（Cormorant 56px＋日本語14px）、右に TEL 053-000-0000・受付時間・プライバシーポリシー。
- **お問い合わせ誘導帯**（SERVICE・COMPANY）: 左右64pxマージン、背景 `#E9DFCC`、padding 96px 64px、2カラム（文言／主ボタン＋TEL）。
- **Footer**（全ページ）: 背景 `#7A5F40`、文字 `#F6F2EA`、padding 72px 64px 40px。ロゴ＋住所/TEL、右にナビ＋Instagram、下段にプライバシーポリシー／© KOMORISHA Co., Ltd.（ダミー）。
- **主ボタン**: 背景 `#2B2926` 文字 `#F6F2EA` padding 16–18px 40px、ラベル左寄せ＋右に「→」、hover 0.3s。

## Screens

### 1. HOME（Komorisha Top.dc.html）
1. Header
2. 英語装飾見出し「Where the Forest Becomes Home.」86px
3. **ヒーローカルーセル**: 左右64px、高さ520px、4枚。5秒ごと自動切替、フェード1.6s＋scale 1.04→1（6s）。ホバーで一時停止。右下にガラス調インジケータ「01 / 04」＋バー（現在28px／他12px、クリックで移動）。
4. INTRODUCTION: grid `150px 1fr 340px` gap 40px。h1「森の恵みで、<br>ずっと暮らす家を。」54px nowrap、サブコピー、主ボタン、右にPICKUP NEWSカード（上罫線墨・下罫線Border）。
5. ワイド写真 16:7（hero-family）
6. ABOUT: 2カラム（文章／重ね写真：3:4 300px×2、2枚目は左225px・上30px、1枚目は上200px）
7. WORKS: 400px幅 3:2 写真6枚の横無限マーキー（55s linear、hoverで停止、配列を2倍して -50% 移動）
8. PHILOSOPHY: ぼかし背景（暗）＋右上写真 320px 4:3、英語見出し52px、直径366pxの1px線の円×3（-30pxずつ重ね）
9. Footer

### 2. SERVICE（Komorisha Service.dc.html）
1. 英語見出し「Our Way of Building.」／SERVICE＋h1「事業内容」＋リード
2. ワイド写真 16:6、下にページ内リンク4分割（01 注文住宅〜04 アフター、hover Surface）
3. 01 注文住宅: 文章＋縦写真 460px 3:4
4. 02 天竜材（背景Surface）: 文章＋重ね写真、下に `<dl>` 2列（240px / 1fr、上罫線墨・行罫線Border）構造材/床/内装 ※カードにしない
5. 03 家づくりの流れ: **6ステップの横並び図**。88px円（STEP＋番号）を1pxの線で連結、円の下にステップ名・24pxアクセント線・説明。最後（アフター）の円のみ塗り `#2B2926`。
6. 04 アフター: 写真全面＋左→右グラデ暗幕、文章は左下
7. FAQ: アコーディオン（初期Q1開、1つだけ開く、`grid-template-rows 0fr→1fr` 0.4s、右端 +/−）
8. 誘導帯 → Footer

### 3. COMPANY（Komorisha Company.dc.html）
1. 英語見出し「Guarding Wood, Guarding Life.」／h1「会社概要」
2. ワイド写真 8:3（company-hero）
3. MESSAGE: 文章＋署名（上罫線）／右に代表写真 440px 3:4 1枚
4. PROFILE（背景Surface）: `<dl>` 180px / 1fr、10行
5. HISTORY: 5年分の横タイムライン（年 44px Cormorant、11px点を1px線上に、最新年の点のみ塗り）
6. ACCESS: 住所・駐車場注記／地図枠（Surface＋inset罫線＋「MAP」）※実装時は Google Maps 埋め込み
7. 誘導帯 → Footer

### 4. CONTACT（Komorisha Contact.dc.html）
1. 英語見出し「Begin with a Conversation.」／h1「お問い合わせ・お見積り依頼」＋リード
2. 2カラム `340px 1fr` gap 96px: 左 sticky の電話案内カード（Surface）、右フォーム
3. フォーム（ラベル常時表示、入力枠 1px Border 角丸2px padding 14px 16px、focus で枠 `#2B2926`、必須タグ＝Accent枠）
   - お名前*・フリガナ*（2列）／メール*／電話／ご相談内容*（select）／建築予定地・ご予算（2列）／連絡方法（メール・電話の ラジオ風ボタン）／メッセージ（textarea 6行）／同意チェック*
4. 送信ボタン、エラーまとめ文、注記
5. 送信完了画面（フォームと差し替え、上へスクロール）
6. Footer（誘導帯なし）

## Interactions & Validation（CONTACT）
- 送信時に検証し、以降は入力ごとに再検証。エラーは項目下に `#A5503A` 13px、枠も `#A5503A`。
- 必須: お名前／フリガナ（カタカナ・スペースのみ）／メール（形式）／ご相談内容／同意。電話は入力時のみ形式チェック（数字・ハイフン10–14桁）。
- 実際の送信機能は持たせない（デザイン確認用）。本実装でフォームバックエンドを付ける場合はユーザーに確認。

## State
- HOME: `slide`（0–3）、`paused`、`menu`
- SERVICE: `faq`（開いている index or null）、`menu`
- CONTACT: `v`（各項目値）、`errors`、`tried`、`sent`、`menu`

## Assets
`design/images/` — すべてAI生成画像（差し替え前提）。JPG・長辺1920px以下に圧縮済み。
- slide-1〜4（HOMEカルーセル）、hero-family、about-meeting-1/2、works-01〜06、philosophy-lumber、company-hero、company-ceo
- ロゴは仮のSVG（DESIGN.md §5 に記載）

## Files
- `design/Komorisha Top.dc.html` / `Service` / `Company` / `Contact` — デザインリファレンス
- `design/support.js`（プレビュー用ランタイム）、`design/image-slot.js`（プレビュー用、本実装では不要）
- `CONTENTS.md` / `DESIGN.md` — 元の仕様書
