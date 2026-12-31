// Connections: heading, panel and texts fade in, rising 24px, one after another. Once.
// Pointing at a number lights up its text, and the other way round.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const parts = [...root.querySelectorAll('[data-part]')];
  const light = (part) => {
    parts.forEach((p) => p.classList.toggle('is-on', p.dataset.part === part));
    root.classList.toggle('has-on', part !== undefined);
  };
  parts.forEach((p) => {
    p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') light(p.dataset.part); });
    p.addEventListener('pointerleave', () => light());
  });

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
