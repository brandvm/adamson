// Full-screen quotes: the words change, the photo stands still. The old quote fades out, the next one comes in from
// the side you are going to. Nothing moves on its own: arrows, ← → keys, or a sideways drag or swipe.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const quotes = [...root.querySelectorAll('[data-quote]')];
  const bars = [...root.querySelectorAll('[data-bar]')];
  const arrows = [...root.querySelectorAll('[data-step]')];
  const current = root.querySelector('[data-current]');
  const last = quotes.length - 1;
  let at = 0;
  let tl;

  const settle = () => {
    if (tl) tl.kill();
    tl = null;
    quotes.forEach((q, i) => q.classList.toggle('is-active', i === at));
    if (!reduced) gsap.set(quotes, { clearProps: 'all' });
  };

  const go = (dir) => {
    const to = at + dir;
    if (to < 0 || to > last) return;
    settle(); // a quick second click finishes the first change at once
    const from = at;
    at = to;
    arrows.forEach((a) => a.setAttribute('aria-disabled', +a.dataset.step < 0 ? at === 0 : at === last));
    bars.forEach((b, i) => b.classList.toggle('is-active', i === at));
    current.textContent = String(at + 1).padStart(2, '0');
    if (reduced) { settle(); return; }
    tl = gsap.timeline({ onComplete: settle })
      .to(quotes[from], { opacity: 0, x: -16 * dir, duration: 0.25, ease: 'power2.in' })
      .add(() => { quotes[from].classList.remove('is-active'); quotes[to].classList.add('is-active'); })
      .fromTo(quotes[to], { opacity: 0, x: 24 * dir }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' });
  };

  if (last > 0) {
    arrows.forEach((a) => a.addEventListener('click', () => go(+a.dataset.step)));
    root.addEventListener('keydown', (e) => {
      const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (dir) { e.preventDefault(); go(dir); }
    });
    // Drag or swipe sideways; with the mouse the quote's text stays selectable
    let x0, y0;
    root.addEventListener('pointerdown', (e) => { x0 = e.pointerType === 'mouse' && e.target.closest('blockquote, figcaption') ? null : e.clientX; y0 = e.clientY; });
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
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.create({
    trigger: root.querySelector('[data-quote]'), start: 'top 85%', once: true,
    onEnter: () => gsap.to(items, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
