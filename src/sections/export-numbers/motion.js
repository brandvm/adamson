// Export numbers: statement, text and facts fade in, rising 24px. Then the two rings spread out from Port Perry, once:
// sound and products going out from one place. The photo stands still and the numbers don't count.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
  gsap.from([...root.querySelectorAll('[data-ring]')].reverse(), {
    scale: 0, opacity: 0, duration: 1.8, ease: 'power3.out', stagger: 0.25, clearProps: 'transform,opacity',
    scrollTrigger: { trigger: root.querySelector('.ad-export__pin'), start: 'top 75%', once: true },
  });
}
