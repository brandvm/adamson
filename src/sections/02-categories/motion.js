// Product categories. Desktop: the first category rises after the hero, pins, and the scroll
// goes through the four as a slider. Each tab's line is the scroll progress through its slide. Phones and tablets: plain
// cards that reveal as they come in.
export default function init(root, { gsap, lenis, reduced }) {
  const $$ = (s) => [...root.querySelectorAll(s)];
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
  const OUT = 0.55;    // s the old picture takes to go dark
  const IN = 0.9;      // s the new one takes to come up, from 0.2s in
  const GROW = 0.05;   // how much the new picture grows as it comes up
  const ROOM = 0.45;   // the last slide stays this much longer (of a slide's scroll) before the page moves on
  const ease = (t) => t * t * (3 - 2 * t);
  const soft = (d) => { const u = Math.abs(d) / SOFT; return u >= 1 ? d : SOFT * (2 * u * u - u * u * u); };
  const clamp = (x) => Math.min(1, Math.max(0, x));

  // ---- Slides: the old one goes dark while the new one comes up and grows a little ----
  let shown = 0, wanted = 0, moving = null, landed = false, forced = null, drawn = null;

  function settle() {
    panels.forEach((p, k) => {
      p.classList.toggle('is-shown', k === shown);
      p.style.zIndex = p.style.opacity = '';
      zooms[k].forEach((z) => { z.style.transform = ''; });
    });
  }
  // Its copy, word and cards come in as its picture does
  const content = () => panels.forEach((p, k) => p.classList.toggle('is-on', landed && k === shown && (!moving || moving.late)));

  function show(k, instantly) {
    wanted = k;
    if (instantly || reduced) { moving?.tl.kill(); moving = null; shown = k; settle(); content(); return; }
    if (moving || k === shown) return;   // a change under way finishes first, then goes straight to the latest
    const from = panels[shown], to = panels[k];
    shown = k;
    moving = { late: false };
    content();
    to.classList.add('is-shown');
    to.style.zIndex = 2;
    moving.tl = gsap.timeline({ onComplete() {
      moving = null;
      settle();
      content();
      if (wanted !== shown) show(wanted);
    } })
      .to(from, { opacity: 0, duration: OUT, ease: 'power1.inOut' }, 0)
      .fromTo(to, { opacity: 0 }, { opacity: 1, duration: IN, ease: 'power1.inOut' }, 0.2)
      .fromTo(zooms[k], { scale: 1 - GROW }, { scale: 1, duration: IN + 0.3, ease: 'power2.out' }, 0.2)
      .call(() => { moving.late = true; content(); }, null, 0.5);
  }

  // ---- Scroll ----
  // Measured on the slider, which never moves on its own, so the effect can't feed back into itself
  const sizes = () => { const vh = stage.offsetHeight, total = slider.offsetHeight - vh; return { vh, total, step: total / (n + ROOM) }; };
  const from = () => -slider.getBoundingClientRect().top;   // how far it's scrolled into, px
  function jump(s) {
    const y = scrollY - from() + s;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo({ top: y, behavior: 'instant' });
  }

  function update() {
    if (!wide.matches) return;
    const { vh, total, step } = sizes(), s = from();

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
  }

  // To slide k with the page pinned: nothing on screen moves with the scroll, so it jumps along unseen
  function turn(k) {
    const { step } = sizes();
    forced = k;
    show(k);
    jump(k * step + 2);
    update();
    requestAnimationFrame(() => requestAnimationFrame(release));
  }

  if (lenis) lenis.on('scroll', update);   // the same frame Lenis moves the page
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', update);

  // ---- Tabs: straight to a category. The wheel or a finger takes over again at once ----
  const release = () => { forced = null; };
  ['wheel', 'touchstart'].forEach((e) => addEventListener(e, release, { passive: true }));
  function goTo(k) {
    if (!wide.matches) {
      if (lenis) lenis.scrollTo(panels[k], { duration: 1.4, offset: -16 }); else panels[k].scrollIntoView();
      return;
    }
    const { total, step } = sizes(), s = from();
    if (s >= 0 && s <= total) { turn(k); return; }
    forced = k;
    show(k, !landed);
    const y = scrollY - s + k * step + 2;
    if (lenis) lenis.scrollTo(y, { duration: 1.4, onComplete: release });
    else { scrollTo({ top: y }); requestAnimationFrame(release); }
  }
  tabs.forEach((t) => t.addEventListener('click', () => goTo(Number(t.dataset.go))));
  // Keyboard: focusing something in the slider before it's pinned brings it in
  stage.addEventListener('focusin', (e) => {
    if (wide.matches && !landed && e.target.matches(':focus-visible')) goTo(wanted);
  });

  // ---- Phones and tablets: each card's parts come in once, as it scrolls into view ----
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting && !wide.matches) { e.target.classList.add('is-on'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -25% 0px' });

  function mode() {
    moving?.tl.kill(); moving = null; forced = null; drawn = null; landed = false;
    stage.style.transform = stage.style.borderRadius = '';
    settle();
    panels.forEach((p) => { p.classList.remove('is-on'); if (wide.matches) seen.unobserve(p); else seen.observe(p); });
    update();
  }
  wide.addEventListener('change', mode);

  // Pictures are unpacked ahead of time, so none of them hitches as it comes in
  addEventListener('load', () => $$('img').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}); }));
  mode();
}
