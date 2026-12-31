// Card slider. Header and cards fade in, rising 24px, once. After that nothing moves on its own.
// Photos on a wide screen: arrows, ← → or a click open the next photo wide while the last one closes.
// Rows that swipe (phones, tablets): arrows move one card; the counter follows the scroll.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const row = root.querySelector('[data-row]');
  const cards = [...row.children];
  const nav = root.querySelector('[data-nav]');
  const now = nav.querySelector('[data-now]');
  const arrows = [...nav.querySelectorAll('[data-step]')];
  const buttons = [...row.querySelectorAll('[data-open]')];
  const wide = matchMedia('(min-width: 992px)');
  const opens = () => buttons.length > 0 && wide.matches; // one photo opens wide, instead of a plain row
  const max = () => row.scrollWidth - row.clientWidth;
  const stop = (i) => Math.min(cards[i].offsetLeft - cards[0].offsetLeft, max());
  let index = Math.max(0, cards.findIndex((c) => c.classList.contains('is-open')));

  // ---- Moving the row ----
  let tween;
  const halt = () => { if (tween) tween.kill(); tween = null; row.classList.remove('is-moving'); };
  const scrollTo = (left, duration, ease) => {
    halt();
    if (reduced) { row.scrollLeft = left; return; }
    row.classList.add('is-moving');
    tween = gsap.to(row, { scrollLeft: left, duration, ease, onComplete: halt });
  };
  const show = () => {
    now.textContent = String(index + 1).padStart(2, '0');
    arrows.forEach((a) => a.setAttribute('aria-disabled', String(a.dataset.step > 0 ? index === cards.length - 1 : index === 0)));
  };

  // ---- One photo open: the one before it stays in view on the left ----
  const open = (i, instant) => {
    index = i;
    cards.forEach((c, k) => c.classList.toggle('is-open', k === i));
    buttons.forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    show();
    // All cards before the open one are narrow, so its place is known before it gets there
    const step = parseFloat(getComputedStyle(row).fontSize) * 18.75 + parseFloat(getComputedStyle(row).columnGap);
    const left = Math.min(Math.max(0, i - 1) * step, max());
    if (instant) { halt(); row.scrollLeft = left; } else scrollTo(left, 0.8, 'power2.inOut');
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => { if (opens() && i !== index) open(i); }));

  // ---- Arrows and keys ----
  const step = (dir) => {
    const to = index + dir;
    if (to < 0 || to >= cards.length) return;
    if (opens()) { open(to); return; }
    index = to;
    show();
    scrollTo(stop(to), 0.7, 'power3.out');
  };
  arrows.forEach((a) => a.addEventListener('click', () => step(+a.dataset.step)));
  root.addEventListener('keydown', (e) => {
    if (nav.hidden || e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    step(e.key === 'ArrowRight' ? 1 : -1);
    if (opens() && row.contains(document.activeElement)) buttons[index].focus({ preventScroll: true });
  });

  // ---- Swiping: the counter follows; the end of the row is the last card ----
  row.addEventListener('scroll', () => {
    if (opens() || tween || max() < 4) return;
    const x = row.scrollLeft;
    if (x >= max() - 4) index = cards.length - 1;
    else index = cards.reduce((best, c, i) => (Math.abs(stop(i) - x) < Math.abs(stop(best) - x) ? i : best), 0);
    show();
  }, { passive: true });
  row.addEventListener('touchstart', halt, { passive: true });
  row.addEventListener('wheel', (e) => { // sideways trackpad scrolling is for the row, not for the page's smooth scroll
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.stopPropagation();
    halt();
  }, { passive: true });

  // ---- Screen size: arrows only where the row moves ----
  let mode;
  const fit = () => {
    nav.hidden = !opens() && max() < 4;
    if (mode !== opens()) {
      mode = opens();
      if (!mode) { index = 0; row.scrollLeft = 0; }
    }
    if (mode) open(index, true); else show();
  };
  addEventListener('resize', fit);
  fit();

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
