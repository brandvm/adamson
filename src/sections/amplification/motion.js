// Amplification: header and cards fade in, rising 24px, one after another. Once.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  // Phones: arrow keys scroll the row, so it must be able to take focus while it overflows
  const row = root.querySelector('[data-row]');
  const focusable = () => { if (row.scrollWidth > row.clientWidth + 4) row.tabIndex = 0; else row.removeAttribute('tabindex'); };
  addEventListener('resize', focusable);
  focusable();
  if (reduced) return;

  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
