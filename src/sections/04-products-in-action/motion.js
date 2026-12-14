// Products in action: an autoplaying slider, one screen tall, that scrolls with the page like any
// other section. Every few seconds the next venue comes up over the last, its photo growing a
// little, then its title and its own products; the gold line under them fills up to the next change.
// It loops. The arrows, ← → keys and a swipe move it by hand.
export default function init(root, { gsap, reduced }) {
  const STAY = 6;       // s from one change to the next
  const FADE = 0.9;     // s for the new photo to come up
  const GROW = 1.8;     // s it keeps growing
  const REST = 1.08;    // its size at rest (it starts at 1)

  const $$ = (s) => [...root.querySelectorAll(s)];
  const slides = $$('.ad-pia__slide'), photos = $$('.ad-pia__photo');
  const titles = $$('.ad-pia__title'), rows = $$('.ad-pia__cards'), bars = $$('.ad-pia__bar');
  const current = root.querySelector('.ad-pia__current'), counter = root.querySelector('.ad-pia__counter');
  const n = slides.length;
  let shown = 0, top = 1, roll = null;

  function label(dir) {
    titles.forEach((t, k) => { t.classList.toggle('is-on', k === shown); k === shown ? t.removeAttribute('aria-hidden') : t.setAttribute('aria-hidden', 'true'); });
    rows.forEach((r, k) => { r.classList.toggle('is-on', k === shown); r.inert = k !== shown; if (k === shown) r.scrollLeft = 0; });
    bars.forEach((b, k) => b.classList.toggle('is-on', k === shown));
    // Counter, the same on every slider: the old number slides out and the new one in, the way it's going
    const text = String(shown + 1).padStart(2, '0');
    if (reduced || !dir) { current.textContent = text; return; }
    roll?.kill();
    roll = gsap.timeline()
      .to(current, { yPercent: -40 * dir, opacity: 0, duration: 0.2, ease: 'power2.in' })
      .call(() => { current.textContent = text; })
      .fromTo(current, { yPercent: 40 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
  }

  // ---- The clock: fills the current line, then moves on ----
  const fill = { v: 0 };
  const clock = reduced ? null : gsap.to(fill, {
    v: 1, duration: STAY, ease: 'none', paused: true,
    onUpdate() { bars[shown].style.setProperty('--fill', fill.v.toFixed(4)); },
    onComplete() { step(1, false); },
  });

  // Previous (-1) / next (1), looping round. A change can start before the last one is done: the
  // new photo simply goes on top
  function step(dir, byHand) {
    const old = shown;
    shown = (shown + dir + n) % n;
    // Screen readers hear a change they made, not every automatic one
    counter.setAttribute('aria-live', byHand ? 'polite' : 'off');
    label(dir);
    const slide = slides[shown];
    slide.classList.add('is-shown');
    slide.style.zIndex = ++top;
    if (reduced) { slides[old].classList.remove('is-shown'); return; }
    gsap.fromTo(slide, { opacity: 0 }, { opacity: 1, duration: FADE, ease: 'power1.inOut', overwrite: true, onComplete() {
      slides.forEach((s, k) => { if (k !== shown) s.classList.remove('is-shown'); });
    } });
    gsap.fromTo(photos[shown], { scale: 1 }, { scale: REST, duration: GROW, ease: 'power2.out', overwrite: true });
    bars[shown].style.setProperty('--fill', '0');
    clock.restart();
    sync();
  }

  // ---- When it plays: in view, tab open, and no keyboard focus or finger on the cards ----
  const held = new Set(['away']);
  function sync() { if (clock) clock.paused(held.size > 0); }
  const hold = (why, on) => { on ? held.add(why) : held.delete(why); sync(); };

  if (!reduced) {
    new IntersectionObserver(([e]) => hold('away', !e.isIntersecting), { threshold: 0.4 }).observe(root);
    document.addEventListener('visibilitychange', () => hold('tab', document.hidden));
    root.addEventListener('focusin', (e) => hold('focus', e.target.matches(':focus-visible')));
    root.addEventListener('focusout', () => hold('focus', false));
  }
  // Have every photo ready before its turn (they load once the section is a screen away)
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    photos.forEach((ph) => { ph.loading = 'eager'; ph.decode().catch(() => {}); });
  }, { rootMargin: '100% 0px' });
  near.observe(root);

  // ---- By hand ----
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.ad-pia__arrow');
    if (b) step(Number(b.dataset.step), true);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') step(1, true);
    else if (e.key === 'ArrowLeft') step(-1, true);
  });
  // Swipe anywhere but the cards, which scroll sideways themselves on phones
  let from = null;
  root.addEventListener('touchstart', (e) => {
    const cards = e.target.closest('.ad-pia__cards');
    from = e.touches.length === 1 && !cards ? e.touches[0] : null;
    if (cards) hold('touch', true);
  }, { passive: true });
  root.addEventListener('touchend', (e) => {
    hold('touch', false);
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from.clientX, dy = e.changedTouches[0].clientY - from.clientY;
    from = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1, true);
  }, { passive: true });
  root.addEventListener('touchcancel', () => { from = null; hold('touch', false); }, { passive: true });

  label();
}
