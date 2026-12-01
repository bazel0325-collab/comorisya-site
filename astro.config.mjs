// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * 公開先：GitHub Pages（https://bazel0325-collab.github.io/comorisya-site/）
 * リポジトリ名や公開先（独自ドメインなど）を変えたら site と base も変える。
 * 独自ドメインで公開する場合は base を '/' にする。
 */
export default defineConfig({
  site: 'https://bazel0325-collab.github.io',
  base: '/comorisya-site',
  vite: {
    plugins: [tailwindcss()],
  },
});
