// Products in action: an autoplaying slider, one screen tall, that scrolls with the page like any
// other section. Every few seconds the next venue wipes in from the right and the gold line under
// the cards fills up to the next change. It loops. Clicking a product card
// shows its slide; arrows, ← → keys and a swipe also move it by hand; the pause button stops it.
export default function init(root, { gsap, reduced }) {
  const STAY = 6;      // s from one change to the next
  const MOVE = 1.4;    // s for the wipe itself
  const FIX = 0.82;    // how much of the frame's move each photo cancels: 1 = fully fixed, so 18% parallax

  const $$ = (s) => [...root.querySelectorAll(s)];
  const slides = $$('.ad-pia__slide'), photos = $$('.ad-pia__photo');
  const titles = $$('.ad-pia__title'), bars = $$('.ad-pia__bar');
  const current = root.querySelector('.ad-pia__current'), counter = root.querySelector('.ad-pia__counter');
  const toggle = root.querySelector('.ad-pia__toggle');
  const n = slides.length;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const wrap = (i) => ((i % n) + n) % n;
  const cards = root.querySelector('.ad-pia__cards'), picks = $$('.ad-pia__pick');

  // The slider moves along numbered places, without limit either way, and `at` says which slide
  // stands in each. Any slide can be put in the next place, so picking a product three slides on
  // is still one wipe, not a run through the slides between.
  const pos = { p: 0 };
  const at = new Map([[0, 0]]);
  let target = 0, shown = 0;          // the place we're heading for, and the slide in it
  let follow = true;                  // phones: the card row keeps up with the slides
  // Distance from slide k to where the slider is now (2 = nowhere near)
  const away = (k) => {
    const j = [Math.floor(pos.p), Math.ceil(pos.p)].find((x) => at.get(x) === k);
    return j === undefined ? 2 : pos.p - j;
  };

  function draw() {
    slides.forEach((s, k) => {
      const d = away(k), seen = Math.abs(d) < 1;
      s.style.visibility = seen ? 'visible' : 'hidden';
      if (!seen) return;
      s.style.transform = `translate3d(${(-d * 100).toFixed(3)}%, 0, 0)`;
      // Cancel most of the frame's move: the photo looks like a fixed background with a little
      // parallax drift. Its visible part is always covered, so it needs no extra width
      photos[k].style.transform = `translate3d(${(d * FIX * 100).toFixed(3)}%, 0, 0)`;
    });
    // Title: fully in within 0.15 of its slide, gone by 0.45; drifts 3em the way the photos go
    titles.forEach((t, k) => {
      const d = away(k);
      t.style.opacity = clamp(1 - (Math.abs(d) - 0.15) / 0.3).toFixed(3);
      t.style.transform = `translate3d(${(-clamp(d, -1, 1) * 3).toFixed(3)}em, 0, 0)`;
    });
  }

  function label() {
    current.textContent = String(shown + 1).padStart(2, '0');
    titles.forEach((t, k) => (k === shown ? t.removeAttribute('aria-hidden') : t.setAttribute('aria-hidden', 'true')));
    bars.forEach((b, k) => b.classList.toggle('is-on', k === shown));
    // The card of the product on show
    picks.forEach((b) => {
      const on = Number(b.dataset.slide) === shown, card = b.parentElement;
      card.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
      // Phones: bring it into view in the card row, unless the visitor is browsing the row
      if (on && follow && cards.scrollWidth > cards.clientWidth) {
        cards.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(cards).paddingLeft), behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  }

  // ---- The clock: fills the current line, then moves on ----
  const fill = { v: 0 };
  const clock = reduced ? null : gsap.to(fill, {
    v: 1, duration: STAY, ease: 'none', paused: true,
    onUpdate() { bars[shown].style.setProperty('--fill', fill.v.toFixed(4)); },
    onComplete() { step(1, false); },
  });

  // Previous (-1) / next (1), looping round
  const step = (dir, byHand) => go(wrap(shown + dir), dir, byHand);

  // Wipe to slide k, coming in from the right (dir 1) or the left (-1)
  function go(k, dir, byHand) {
    if (k === shown) return;
    // That place may still be on screen from a move under way, with another slide in it: use the other side
    const place = target + dir;
    if (Math.abs(pos.p - place) < 1 && at.get(place) !== k) dir = -dir;
    target += dir;
    at.set(target, k);
    shown = k;
    if (byHand) follow = true;
    // Screen readers hear a change they made, not every automatic one
    counter.setAttribute('aria-live', byHand ? 'polite' : 'off');
    label();
    if (reduced) { pos.p = target; draw(); return; }
    bars[shown].style.setProperty('--fill', '0');
    gsap.to(pos, { p: target, duration: MOVE, ease: 'power3.inOut', overwrite: true, onUpdate: draw });
    clock.restart();
    sync();
    // Paused by the visitor: no countdown, so show the new line whole
    if (held.has('user')) bars[shown].style.setProperty('--fill', '1');
  }

  // ---- When it plays: in view, tab open, not paused, and no keyboard focus or finger on the cards ----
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
    photos.forEach((ph) => { ph.loading = 'eager'; });
  }, { rootMargin: '100% 0px' });
  near.observe(root);

  // ---- By hand ----
  root.addEventListener('click', (e) => {
    // A product card shows its slide; its Explore Product link is separate and just follows its href
    const pick = e.target.closest('.ad-pia__pick');
    if (pick) { const k = Number(pick.dataset.slide); go(k, k > shown ? 1 : -1, true); return; }
    const b = e.target.closest('.ad-pia__arrow');
    if (b === toggle) {
      const pause = !held.has('user');
      // Play means play, even with keyboard focus still on the button
      if (!pause) held.delete('focus');
      hold('user', pause);
      root.classList.toggle('is-paused', pause);
      toggle.setAttribute('aria-label', pause ? 'Play slideshow' : 'Pause slideshow');
    } else if (b) step(Number(b.dataset.step), true);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') step(1, true);
    else if (e.key === 'ArrowLeft') step(-1, true);
  });
  // Swiping the card row means browsing it: stop moving it along until the next pick or arrow
  cards.addEventListener('touchmove', () => { follow = false; }, { passive: true });
  // Swipe anywhere but the cards, which scroll sideways themselves on phones
  let from = null;
  root.addEventListener('touchstart', (e) => {
    from = e.touches.length === 1 && !e.target.closest('.ad-pia__cards') ? e.touches[0] : null;
    if (e.target.closest('.ad-pia__cards')) hold('touch', true);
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
  draw();
}
