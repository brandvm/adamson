// Product categories. Desktop: the first category rises over the sentence, pins, and the scroll
// goes through the four as a slider. Phones and tablets: plain cards that reveal as they come in.
export default function init(root, { gsap, lenis, reduced }) {
  const $$ = (s) => [...root.querySelectorAll(s)];
  const sentence = root.querySelector('.ad-cats__sentence');
  const words = $$('.ad-cats__word-btn'), groups = $$('.ad-cats__tiles');
  const slider = root.querySelector('.ad-cats__slider'), stage = root.querySelector('.ad-cats__stage');
  const panels = $$('.ad-cats__panel'), tabs = $$('.ad-cats__tab');
  const zooms = panels.map((p) => [...p.querySelectorAll('.ad-cats__zoom')]);
  const wide = matchMedia('(min-width: 992px)');
  const n = panels.length;
  root.classList.add('is-live');

  // The way in (the "drum")
  const MIN = 0.72;    // zoom at the bottom of the screen
  const TILT = 14;     // degrees of tilt there
  const DEPTH = 6;     // em it recedes there
  const LAND = 0.06;   // "landed" = within this much of a screen from pinned
  const SOFT = 0.6;    // the last part of the way, in screens, where it slows down to land
  // The slider
  const MOVE = 1.1;    // s for one slide to wipe in over the last
  const HOLD = 0.7;    // how much of the wipe the picture itself sits out, so it looks fixed
  const ROOM = 0.45;   // the last slide stays this much longer (of a slide's scroll) before the page moves on
  const ease = (t) => t * t * (3 - 2 * t);
  const soft = (d) => { const u = Math.abs(d) / SOFT; return u >= 1 ? d : SOFT * (2 * u * u - u * u * u); };
  const clamp = (x) => Math.min(1, Math.max(0, x));

  // ---- Slides ----
  let shown = 0, wanted = 0, moving = null, landed = false, forced = null, drawn = null;

  const place = (k, x, z) => {
    panels[k].style.transform = x ? `translate3d(${x.toFixed(3)}%, 0, 0)` : '';
    zooms[k].forEach((el) => { el.style.transform = z ? `translate3d(${z.toFixed(3)}%, 0, 0)` : ''; });
  };
  function settle() {
    panels.forEach((p, k) => {
      p.classList.toggle('is-shown', k === shown);
      p.style.zIndex = '';
      place(k, 0, 0);
    });
  }
  // Its copy, word and cards come in once it's in place
  const content = () => panels.forEach((p, k) => p.classList.toggle('is-on', landed && k === shown && (!moving || moving.late)));

  function show(k, instantly) {
    wanted = k;
    if (instantly || reduced) { moving?.tween.kill(); moving = null; shown = k; settle(); content(); return; }
    if (moving || k === shown) return;   // a slide on its way finishes first, then goes straight to the latest
    const from = shown, dir = k > from ? 1 : -1, t = { v: 0 };
    shown = k;
    moving = { late: false };
    content();
    panels[k].classList.add('is-shown');
    panels[k].style.zIndex = 2;
    const draw = () => {
      const left = 1 - t.v;
      place(k, 100 * dir * left, -100 * HOLD * dir * left);
      place(from, -14 * dir * t.v, 0);
      if (!moving.late && t.v > 0.93) { moving.late = true; content(); }
    };
    draw();
    moving.tween = gsap.to(t, { v: 1, duration: MOVE, ease: 'power3.inOut', onUpdate: draw, onComplete() {
      moving = null;
      settle();
      content();
      if (wanted !== shown) show(wanted);
    } });
  }

  // ---- Scroll ----
  // Measured on the slider, which never moves on its own, so the effect can't feed back into itself
  const sizes = () => { const vh = stage.offsetHeight, total = slider.offsetHeight - vh; return { vh, total, step: total / (n + ROOM) }; };
  function update() {
    if (!wide.matches) return;
    const { vh, total, step } = sizes(), s = -slider.getBoundingClientRect().top;

    // d: 1 just below the screen, 0 pinned. It leaves flat with the page
    const d = clamp(-s / vh);
    if (d !== drawn) {
      drawn = d;
      const t = ease(d), scale = 1 - (1 - MIN) * t;
      stage.style.transform = d === 0 || reduced ? '' : `translate3d(0, ${((soft(d) - d) * vh).toFixed(2)}px, 0) perspective(150em) translateZ(${(-DEPTH * t).toFixed(3)}em) rotateX(${(TILT * t).toFixed(3)}deg) scale(${scale.toFixed(4)})`;
      stage.style.borderRadius = d === 0 || reduced ? '' : `${(1.25 * clamp(d * 4)).toFixed(2)}em`;
    }
    const now = d < LAND;
    if (now !== landed) { landed = now; content(); }

    // Which slide: a little slack at the borders, so a tiny scroll back doesn't flip it
    const raw = s / step;
    let k = forced ?? Math.min(n - 1, Math.max(0, Math.floor(raw)));
    if (forced === null && Math.abs(k - wanted) === 1 && raw > wanted - 0.05 && raw < wanted + 1.05) k = wanted;
    if (k !== wanted) show(k, !landed);

    tabs.forEach((tab, i) => {
      const on = i === wanted;
      tab.classList.toggle('is-active', on);
      if (on) tab.setAttribute('aria-current', 'true'); else tab.removeAttribute('aria-current');
      tab.style.setProperty('--p', on ? clamp((raw - i) / (i === n - 1 ? 1 + ROOM : 1)).toFixed(4) : '0');
    });

    // The sentence can be hovered and tabbed to until the slider has covered it
    const covered = d === 0;
    if (covered !== sentence.classList.contains('is-covered')) {
      sentence.classList.toggle('is-covered', covered);
      words.forEach((w) => { w.tabIndex = covered ? -1 : 0; });
      if (covered) focusWord(null);
    }
  }

  if (lenis) lenis.on('scroll', update);   // the same frame Lenis moves the page
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', update);

  // ---- Tabs and the sentence's words: straight to a category ----
  const release = () => { forced = null; };
  ['wheel', 'touchstart'].forEach((e) => addEventListener(e, release, { passive: true }));
  function goTo(k) {
    if (!wide.matches) {
      if (lenis) lenis.scrollTo(panels[k], { duration: 1.4, offset: -16 }); else panels[k].scrollIntoView();
      return;
    }
    const { total, step } = sizes(), top = slider.getBoundingClientRect().top, y = top + scrollY + k * step + 2;
    forced = k;
    show(k, !landed);
    // Pinned: nothing on screen moves with the scroll, so it jumps and only the slide changes
    if (top <= 0 && top >= -total) {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo({ top: y });
      requestAnimationFrame(() => requestAnimationFrame(() => { release(); update(); }));
    } else if (lenis) lenis.scrollTo(y, { duration: 1.4, onComplete: release });
    else { scrollTo({ top: y }); requestAnimationFrame(release); }
  }
  tabs.forEach((t) => t.addEventListener('click', () => goTo(Number(t.dataset.go))));
  words.forEach((w) => w.addEventListener('click', () => goTo(Number(w.dataset.go))));
  // Keyboard: focusing something in the slider before it's pinned brings it in
  stage.addEventListener('focusin', (e) => { if (wide.matches && !landed && e.target.matches(':focus-visible')) goTo(wanted); });

  // ---- The sentence: hover or focus a word: the rest dims, it turns gold, its product tiles gather round ----
  function focusWord(i) {
    sentence.classList.toggle('has-focus', i !== null);
    words.forEach((w, k) => w.classList.toggle('is-focus', k === i));
    groups.forEach((g, k) => g.classList.toggle('is-shown', k === i));
  }
  words.forEach((w, i) => {
    w.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') focusWord(i); });
    w.addEventListener('focus', () => { if (w.matches(':focus-visible')) focusWord(i); });
  });
  sentence.addEventListener('pointerleave', () => focusWord(null));
  sentence.addEventListener('focusout', (e) => { if (!sentence.contains(e.relatedTarget)) focusWord(null); });
  // The sticky offset centres the sentence, so it needs its real height
  new ResizeObserver(([entry]) => root.style.setProperty('--sentence-h', `${entry.borderBoxSize[0].blockSize}px`)).observe(sentence);

  // ---- Phones and tablets: each card's parts come in once, as it scrolls into view ----
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting && !wide.matches) { e.target.classList.add('is-on'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -25% 0px' });

  function mode() {
    moving?.tween.kill(); moving = null; forced = null; drawn = null; landed = false;
    stage.style.transform = stage.style.borderRadius = '';
    settle();
    panels.forEach((p) => { p.classList.remove('is-on'); if (wide.matches) seen.unobserve(p); else seen.observe(p); });
    if (!wide.matches) { sentence.classList.remove('is-covered'); words.forEach((w) => { w.tabIndex = 0; }); }
    update();
  }
  wide.addEventListener('change', mode);

  // Pictures are unpacked ahead of time, so none of them hitches as it comes in
  addEventListener('load', () => $$('img').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}); }));
  mode();
}
