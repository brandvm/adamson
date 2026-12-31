// Designed for the space: heading and points fade in, rising 24px, one after another; the photo comes with the heading. Once.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  // On phones they are stacked, so each waits until it comes into view
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: (i, el) => (el.matches('.ad-space__photo') ? 0 : i * 0.1), clearProps: 'transform,opacity' }),
  });
}
