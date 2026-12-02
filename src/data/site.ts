/**
 * サイト全体の文言・会社情報（CONTENTS.md より）
 * 社名・住所・電話・数値はすべてダミー。営業先ごとにここを差し替える。
 */

import { withBase } from '../lib/url';

export const company = {
  name: '木守舎',
  nameEn: 'KOMORISHA',
  legalName: '株式会社 木守舎',
  copyright: '© KOMORISHA Co., Ltd.（ダミー）',
  zip: '〒430-0000',
  address: '静岡県浜松市中央区○○町1-2-3（ダミー）',
  tel: '053-000-0000',
  telHref: 'tel:0530000000',
  hours: '9:00〜18:00・水曜定休',
  instagram: '#',
  privacyPolicy: '#',
} as const;

export const meta = {
  siteName: '木守舎',
  title: '木守舎 - 森の恵みで、ずっと暮らす家を。',
  description:
    '静岡県浜松市の注文住宅会社・木守舎。地元の天竜杉・天竜ヒノキを使い、設計から施工、アフターメンテナンスまで社内で一貫して担当します。家づくりのご相談・お見積りはお気軽に。',
  ogTitle: '木守舎 - 森の恵みで、ずっと暮らす家を。',
  ogDescription: '静岡の木で建てる、長く暮らせる注文住宅。ご相談・お見積りはお気軽にどうぞ。',
} as const;

export type PageKey = 'home' | 'service' | 'company' | 'contact';

export const nav: { key: PageKey; href: string; en: string; ja: string }[] = [
  { key: 'home', href: withBase('/'), en: 'HOME', ja: 'ホーム' },
  { key: 'service', href: withBase('/service/'), en: 'SERVICE', ja: '事業内容' },
  { key: 'company', href: withBase('/company/'), en: 'COMPANY', ja: '会社概要' },
  { key: 'contact', href: withBase('/contact/'), en: 'CONTACT', ja: 'お問い合わせ' },
];

export const contactBand = {
  label: 'CONTACT',
  title: '家づくりのご相談は、｜お気軽に。',
  body: ['土地探しがまだの方も、まずはお話を聞かせてください。', 'ご予算やご希望に合わせて、一緒に考えます。'],
  cta: '見積り・相談はこちら',
};

/* ---------- HOME ---------- */

export const heroSlides = [
  { src: withBase('/images/slide-1-living.webp'), alt: '木の香りが感じられる、自然光の入る住まいのリビング' },
  { src: withBase('/images/slide-2-engawa.webp'), alt: '庭の緑に面した、木の縁側と広い開口' },
  { src: withBase('/images/slide-3-exterior.webp'), alt: '木々に囲まれた、杉板張りの木の家の外観' },
  { src: withBase('/images/slide-4-carpenter.webp'), alt: '鉋で木材を削る大工の手元' },
];

export const news = [
  { date: '2026.10.05', title: '完成見学会のお知らせ', href: '#' },
  { date: '2026.09.20', title: '家づくり相談会を開催します', href: '#' },
  { date: '2026.09.01', title: 'ホームページをリニューアルしました', href: '#' },
];

export const works = [
  { no: '01', src: withBase('/images/works-01-living.webp'), cap: '木のぬくもりが広がるリビング', alt: '無垢の床と大きな窓があるリビング' },
  { no: '02', src: withBase('/images/works-02-atrium.webp'), cap: '光の入る吹き抜け', alt: '高い天井に木の梁が見える吹き抜け' },
  { no: '03', src: withBase('/images/works-03-dining.webp'), cap: '家族が集まるダイニング', alt: '木のテーブルが置かれたダイニング' },
  { no: '04', src: withBase('/images/works-04-entrance.webp'), cap: '杉の香る玄関', alt: '杉板の壁が見える玄関' },
  { no: '05', src: withBase('/images/works-05-engawa.webp'), cap: '庭とつながる縁側', alt: '庭に面した木の縁側' },
  { no: '06', src: withBase('/images/works-06-dusk.webp'), cap: '夕暮れの外観', alt: '夕暮れの中で明かりが灯る木の家の外観' },
];

export const philosophy = [
  { no: '01', en: 'WOOD', jp: '地元の木を使う', note: '天竜杉・天竜ヒノキを、構造材から内装まで、暮らしの近くに取り入れます。' },
  { no: '02', en: 'CRAFT', jp: '顔の見える家づくり', note: '設計・現場・アフターまで、社内のスタッフが一貫して担当します。' },
  { no: '03', en: 'CARE', jp: '長く住める家', note: '完成後も定期的に点検し、10年後、30年後も安心して暮らせるよう寄り添います。' },
];

/* ---------- SERVICE ---------- */

export const serviceToc = [
  { no: '01', label: '注文住宅', href: '#custom' },
  { no: '02', label: '天竜杉・天竜ヒノキ', href: '#wood' },
  { no: '03', label: '家づくりの流れ', href: '#flow' },
  { no: '04', label: 'アフターメンテナンス', href: '#after' },
];

export const woodUses = [
  { title: '構造材（柱・梁）', body: '家を支える部分に、地元の木を使います。' },
  { title: '床', body: '素足で触れる場所に、木のやわらかさを。' },
  { title: '内装', body: '壁や天井、造作家具にも、木を取り入れます。' },
];

export const flowSteps = [
  { no: '01', step: 'ご相談', desc: 'ご要望やご不安をお聞きします。土地探しからのご相談も歓迎です。' },
  { no: '02', step: 'プラン・｜お見積り', desc: 'ご要望をもとに、間取りのプランとお見積りをご提案します。' },
  { no: '03', step: 'ご契約', desc: '内容にご納得いただいたうえで、ご契約となります。' },
  { no: '04', step: '施工', desc: '現場監督と大工が、丁寧に家を建てていきます。進み具合もご報告します。' },
  { no: '05', step: 'お引き渡し', desc: '最終確認のうえ、鍵をお渡しします。暮らしのご案内もいたします。' },
  { no: '06', step: 'アフター', desc: '定期的な点検で、暮らしを見守ります。気になることはいつでもご相談を。' },
];

export const faqs = [
  { no: 'Q1', q: '予算が決まっていなくても｜相談できますか？', a: 'はい、できます。ご希望やご事情を伺いながら、無理のない計画を一緒に考えます。' },
  { no: 'Q2', q: '相談から完成までは、｜どのくらいかかりますか？', a: 'ご要望や規模によって異なります。目安は、ご相談の際にご説明します。（ダミー）' },
  { no: 'Q3', q: '土地がまだ｜決まっていません。', a: '土地探しからのご相談も承ります。まずはお話を聞かせてください。' },
  { no: 'Q4', q: '天竜材を使うと、｜費用は変わりますか？', a: '使う場所や量によって異なります。お見積りの際に、内訳をご説明します。' },
  { no: 'Q5', q: '完成見学会は｜開催していますか？', a: '不定期で開催しています。開催のお知らせは、NEWSでご案内します。（ダミー）' },
];

/* ---------- COMPANY ---------- */

export const companyProfile = [
  { k: '社名', v: '株式会社 木守舎（KOMORISHA Co., Ltd.）' },
  { k: '創業', v: '2022年（ダミー）' },
  { k: '代表者', v: '代表取締役　○○　○○（ダミー）' },
  { k: '従業員数', v: '約30名（ダミー）' },
  { k: '所在地', v: '〒430-0000 静岡県浜松市中央区○○町1-2-3（ダミー）' },
  { k: '電話番号', v: '053-000-0000（ダミー）' },
  { k: '営業時間', v: '9:00〜18:00（水曜定休）（ダミー）' },
  { k: '対応エリア', v: '静岡県内（西部・中部を中心に、ご相談に応じて県内全域）' },
  { k: '事業内容', v: '注文住宅の設計・施工、アフターメンテナンス' },
  { k: '許認可', v: '建設業許可番号（ダミー・実際の案件では正式な番号を記載）' },
];

export const history = [
  { year: '2022', text: '静岡県浜松市にて｜創業' },
  { year: '2023', text: '設計部門を｜拡充' },
  { year: '2024', text: '初の完成見学会を｜開催' },
  { year: '2025', text: 'スタッフが｜30名に' },
  { year: '2026', text: '創業5年目を｜迎える' },
];

/* ---------- CONTACT ---------- */

export const consultTypes = ['新築のご相談', 'お見積りのご依頼', '土地探しのご相談', '見学会のご予約', 'その他'];
export const budgets = ['未定', '〜3,000万円', '3,000〜4,000万円', '4,000万円〜'];
export const contactMethods = ['メール', '電話'];
