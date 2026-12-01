/**
 * サイト内のリンク・画像のパスに、公開先のベースパス（GitHub Pages ならリポジトリ名）を付ける。
 * 例: withBase('/service/') → '/comorisya-site/service/'
 * サイト内のパスは必ずこれを通して書く（直接 '/images/...' と書くと公開先で表示されない）。
 */
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
