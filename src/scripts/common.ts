/** 全ページ共通：全画面メニュー／スクロールで現れる要素／スマホの固定お問い合わせボタン */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 全画面メニュー（フェード 0.4s） ---------- */
function initMenu() {
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!menu || !openBtn || !closeBtn) return;

  const focusables = () =>
    Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));

  const open = () => {
    menu.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    openBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      menu.dataset.open = '';
      closeBtn.focus();
    });
  };

  const close = () => {
    delete menu.dataset.open;
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    const done = () => {
      menu.hidden = true;
      openBtn.focus();
    };
    if (reducedMotion.matches) done();
    else window.setTimeout(done, 400);
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  // ページ内リンク・同一ページへのリンクでも閉じる
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => close()));
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key !== 'Tab') return;
    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ---------- スクロールで現れる要素（一度だけ） ---------- */
function initReveal() {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  targets.forEach((el) => io.observe(el));
}

/* ---------- スマホの固定お問い合わせボタン ---------- */
function initMobileCta() {
  const cta = document.querySelector<HTMLElement>('[data-mobile-cta]');
  const footer = document.querySelector('footer');
  if (!cta || !footer) return;

  let nearFooter = false;
  new IntersectionObserver(([entry]) => {
    nearFooter = entry.isIntersecting;
    update();
  }).observe(footer);

  function update() {
    const show = window.scrollY > 120 && !nearFooter;
    if (show) cta!.dataset.show = '';
    else delete cta!.dataset.show;
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- 別ページから移動してきたときは先頭から表示する ----------
 * プレビュー環境など、サイトが枠（iframe）の中に表示される場合に
 * 外側のスクロール位置が残り、移動先のページが途中から表示されるのを防ぐ。
 * ページ内リンク（#付き）・戻る／進む・再読み込みのときは位置を変えない。
 */
function scrollToTopOnNavigate() {
  if (location.hash) return;
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (nav && nav.type !== 'navigate') return;
  window.scrollTo(0, 0);
  if (window.self !== window.top) {
    document.body.scrollIntoView({ block: 'start' });
  }
}

scrollToTopOnNavigate();
initMenu();
initReveal();
initMobileCta();
