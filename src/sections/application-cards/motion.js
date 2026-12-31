// Applications cards: the heading, then the three cards fade in, rising 24px, left to right. Once.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  [[root.querySelector('[data-head]')], [...root.querySelectorAll('[data-card]')]].forEach((els) => {
    gsap.set(els, { opacity: 0, y: 24 });
    ScrollTrigger.create({
      trigger: els[0], start: 'top 85%', once: true,
      onEnter: () => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
    });
  });
}
