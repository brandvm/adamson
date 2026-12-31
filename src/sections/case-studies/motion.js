// Case study slider. The next photo slides in over the last from the side you are going to, and its text follows,
// so the direction is clear. Nothing moves on its own: arrows, ← → keys, or a sideways drag or swipe.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const card = root.querySelector('[data-card]');
  const photos = [...root.querySelectorAll('[data-photo]')];
  const cases = [...root.querySelectorAll('[data-case]')];
  const arrows = [...root.querySelectorAll('[data-step]')];
  const current = root.querySelector('[data-current]');
  const last = cases.length - 1;
  let at = 0;
  let tl;

  const settle = () => {
    if (tl) tl.kill();
    tl = null;
    [photos, cases].forEach((list) => list.forEach((el, i) => el.classList.toggle('is-active', i === at)));
    if (reduced) return;
    gsap.set([...photos, ...photos.map((p) => p.firstElementChild), ...cases, ...root.querySelectorAll('[data-part]'), current], { clearProps: 'all' });
  };

  const go = (dir) => {
    const to = at + dir;
    if (to < 0 || to > last) return;
    settle(); // a quick second click finishes the first change at once
    const from = at;
    at = to;
    arrows.forEach((a) => a.setAttribute('aria-disabled', +a.dataset.step < 0 ? at === 0 : at === last));
    const number = String(at + 1).padStart(2, '0');
    if (reduced) { current.textContent = number; settle(); return; }

    const parts = cases[to].querySelectorAll('[data-part]');
    photos[to].classList.add('is-active');
    gsap.set(photos[to], { zIndex: 1 });
    tl = gsap.timeline({ onComplete: settle })
      .fromTo(photos[to], { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, 0)
      .fromTo(photos[to].firstElementChild, { xPercent: 14 * dir }, { xPercent: 0, duration: 0.9, ease: 'power3.inOut' }, 0)
      .to(photos[from].firstElementChild, { xPercent: -14 * dir, duration: 0.9, ease: 'power3.inOut' }, 0)
      .to(cases[from], { opacity: 0, x: -16 * dir, duration: 0.25, ease: 'power2.in' }, 0)
      .to(current, { yPercent: -40 * dir, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0)
      .add(() => { current.textContent = number; cases[from].classList.remove('is-active'); cases[to].classList.add('is-active'); }, 0.3)
      .fromTo(current, { yPercent: 40 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out', immediateRender: false }, 0.31)
      .fromTo(parts, { opacity: 0, x: 24 * dir }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, 0.35);
  };

  if (last > 0) {
    arrows.forEach((a) => a.addEventListener('click', () => go(+a.dataset.step)));
    card.addEventListener('keydown', (e) => {
      const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (dir) { e.preventDefault(); go(dir); }
    });
    // Drag or swipe the photo sideways; the text stays selectable with the mouse
    let x0, y0;
    card.addEventListener('pointerdown', (e) => { x0 = e.pointerType === 'mouse' && !e.target.closest('.ad-cases__photos') ? null : e.clientX; y0 = e.clientY; });
    addEventListener('pointerup', (e) => {
      if (x0 == null) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - y0)) go(dx < 0 ? 1 : -1);
      x0 = null;
    });
    addEventListener('pointercancel', () => { x0 = null; });
  }

  // ---- Arrival, once ----
  if (reduced) return;
  [root.querySelector('[data-head]'), card].forEach((el) => {
    gsap.set(el, { opacity: 0, y: 24 });
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform,opacity' }) });
  });
}
