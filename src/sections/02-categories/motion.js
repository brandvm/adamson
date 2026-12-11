// Product categories: the drum, the pin and the tabs, all driven by the scroll position.
// No GSAP timeline: each frame, every panel's place is worked out from where its slot is.
export default function init(root, { lenis, reduced }) {
  const slots = [...root.querySelectorAll('.ad-cats__slot')];
  const panels = slots.map((s) => s.querySelector('.ad-cats__panel'));
  const zooms = panels.map((p) => [...p.querySelectorAll('.ad-cats__zoom')]);
  const tabs = [...root.querySelectorAll('.ad-cats__tab')];
  const wide = matchMedia('(min-width: 992px)');
  const sentence = root.querySelector('.ad-cats__sentence');
  const words = [...sentence.querySelectorAll('.ad-cats__word-btn')];
  const groups = [...sentence.querySelectorAll('.ad-cats__tiles')];
  const pin = root.querySelector('.ad-cats__pin');
  let hoverable = true;
  const drawn = [];
  root.classList.add('is-live');

  const MIN = 0.72;    // zoom at the edges of the screen
  const TILT = 14;     // degrees of tilt at the edges
  const DEPTH = 6;     // em it recedes at the edges
  const LAND = 0.06;   // "landed" = within this much of a screen from sitting still
  const SOFT = 0.6;    // the last part of the way, in screens, where it slows down to land
  const ease = (t) => t * t * (3 - 2 * t);
  // Position on the way in: follows the scroll, then eases to a stop instead of stopping dead
  const soft = (d) => { const u = Math.abs(d) / SOFT; return u >= 1 ? d : Math.sign(d) * SOFT * (2 * u * u - u * u * u); };
  const clamp = (x) => Math.min(1, Math.max(0, x));

  // Measured on the slots, which never move on their own, so the effect can't feed back into itself
  function update() {
    const vh = panels[0].offsetHeight;
    const rects = slots.map((s) => s.getBoundingClientRect());
    let active = 0, current = -1;
    rects.forEach((r, k) => {
      // Sentence: a category's word lights up while it's still below the fold, and holds until its
      // picture covers the sentence (the panel's middle above 60% of the screen). The first waits
      // until it reaches the bottom of the screen, so the sentence is first seen at rest.
      const top = Math.max(0, Math.min(r.top, r.bottom - vh));
      if (current === -1 && r.top < vh * (k === 0 ? 1 : 1.35) && top + vh / 2 > vh * 0.6) current = k;
      // d: 1 just below the screen, 0 landed and pinned, −1 gone off the top
      // The last one has nothing after it to hide its exit, so it leaves flat with the page
      // (no lag, shrink or corners) and never overlaps the next section
      const d = r.top > 0 ? Math.min(1, r.top / vh) : k === rects.length - 1 ? 0 : -clamp((vh - r.bottom) / vh);
      if (drawn[k] !== d) {
        drawn[k] = d;
        // Everything is at rest (no speed) when it lands, so nothing stops suddenly
        const n = Math.abs(d), t = ease(n), m = reduced ? 0 : wide.matches ? 1 : 0.6;
        const scale = 1 - (1 - MIN) * t * m, tilt = Math.sign(d) * TILT * t * m, depth = -DEPTH * t * m;
        const y = reduced ? 0 : (soft(d) - d) * vh;
        panels[k].style.transform = d === 0 ? '' : `translate3d(0, ${y.toFixed(2)}px, 0) perspective(150em) translateZ(${depth.toFixed(3)}em) rotateX(${tilt.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
        panels[k].style.borderRadius = d === 0 ? '' : `${(1.25 * clamp(n * 4) * Math.min(1, m * 2)).toFixed(2)}em`;
        zooms[k].forEach((z) => { z.style.transform = d === 0 ? '' : `scale(${(1 + (1 - scale) * 0.3).toFixed(4)})`; });
      }
      // On while landed, and off as soon as the next picture is on its way up
      const next = rects[k + 1];
      panels[k].classList.toggle('is-on', Math.abs(d) < LAND && (!next || next.top > vh * 0.97));
      if (r.top < vh / 2) active = k;
    });

    // Tabs: a category's line fills from when it takes over the middle of the screen until the next
    // one does. The last one ends when it stops being pinned.
    tabs.forEach((tab, k) => {
      const on = k === active, r = rects[k];
      tab.classList.toggle('is-active', on);
      if (on) tab.setAttribute('aria-current', 'true'); else tab.removeAttribute('aria-current');
      const next = rects[k + 1], from = vh / 2, to = next ? vh / 2 - (next.top - r.top) : vh - r.height;
      tab.style.setProperty('--p', on ? clamp((from - r.top) / (from - to)).toFixed(4) : '0');
    });
    // Only while the sentence is pinned in the middle: not while it's rising or leaving
    const sb = sentence.getBoundingClientRect();
    if (Math.abs((sb.top + sb.bottom) / 2 - innerHeight / 2) > 2) current = -1;
    sentence.classList.toggle('has-current', current !== -1);
    words.forEach((w, k) => w.classList.toggle('is-current', k === current));

    // Hover only while the sentence is on its own, before the first category comes up
    const canHover = rects[0].top >= vh;
    if (canHover !== hoverable) {
      hoverable = canHover;
      sentence.classList.toggle('is-locked', !hoverable);
      words.forEach((w) => { w.tabIndex = hoverable ? 0 : -1; });
      if (!hoverable) focusWord(null);
    }
    // After the last category the sentence is gone: it fades out as the last picture starts to
    // leave (bottom edge from 98% to 75% of the screen), so it's never uncovered again
    const lastBottom = panels[panels.length - 1].getBoundingClientRect().bottom;
    const fade = rects[rects.length - 1].top > vh ? 1 : clamp((lastBottom - vh * 0.75) / (vh * 0.23));
    pin.style.opacity = fade.toFixed(3);
    pin.style.visibility = fade > 0 ? '' : 'hidden';

    // They arrive with the first picture and leave with the last
    const first = rects[0], end = rects[rects.length - 1];
    root.style.setProperty('--tabs', (clamp(1 - (first.top / vh - 0.05) / 0.4) * clamp(1 - ((vh - end.bottom) / vh - 0.05) / 0.4)).toFixed(3));
  }

  // With Lenis, redraw in the same frame Lenis moves the page; without it, on scroll
  if (lenis) lenis.on('scroll', update);
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', update);
  wide.addEventListener('change', update);

  // Pictures are unpacked ahead of time, so none of them hitches as it comes in
  addEventListener('load', () => root.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}); }));

  const goTo = (k) => {
    const top = slots[k].getBoundingClientRect().top + scrollY + 2;
    if (lenis) lenis.scrollTo(top, { duration: 1.4 }); else scrollTo({ top });
  };
  tabs.forEach((t) => t.addEventListener('click', () => goTo(Number(t.dataset.go))));
  words.forEach((w) => w.addEventListener('click', () => goTo(Number(w.dataset.go))));

  // Hover / focus on a word: the rest dims, it turns gold and its product tiles gather around it
  function focusWord(i) {
    sentence.classList.toggle('has-focus', i !== null);
    words.forEach((w, k) => w.classList.toggle('is-focus', k === i));
    groups.forEach((g, k) => g.classList.toggle('is-shown', k === i));
  }
  words.forEach((w, i) => {
    w.addEventListener('pointerenter', () => { if (hoverable) focusWord(i); });
    w.addEventListener('focus', () => { if (hoverable) focusWord(i); });
  });
  sentence.addEventListener('pointerleave', () => focusWord(null));
  sentence.addEventListener('focusout', (e) => { if (!sentence.contains(e.relatedTarget)) focusWord(null); });

  // The sticky offset centres the sentence, so it needs its real height
  new ResizeObserver(([entry]) => root.style.setProperty('--sentence-h', `${entry.borderBoxSize[0].blockSize}px`)).observe(sentence);
  // Keyboard: focusing something in a category that isn't showing brings it in
  slots.forEach((s, k) => s.addEventListener('focusin', () => { if (!panels[k].classList.contains('is-on')) goTo(k); }));

  update();
}
