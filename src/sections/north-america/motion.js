// Made in North America: title and line fade in together, rising 24px, when the title comes into view. Once. The photo stands still.
export default function init(root, { gsap, reduced }) {
  if (reduced) return;
  const items = root.querySelectorAll('[data-item]');
  gsap.from(items, { opacity: 0, y: 24, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity', scrollTrigger: { trigger: items[0], start: 'top 85%', once: true } });
}
