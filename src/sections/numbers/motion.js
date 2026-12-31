// Numbers on a photo: the heading, then the four numbers fade in, rising 24px, left to right. Once.
// The photo stands still and the numbers don't count up.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  [[root.querySelector('[data-item]')], [...root.querySelectorAll('[data-stat]')]].forEach((els) => {
    gsap.set(els, { opacity: 0, y: 24 });
    ScrollTrigger.create({
      trigger: els[0], start: 'top 85%', once: true,
      onEnter: () => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
    });
  });
}
