// Staff photo: starts 12% closer and opens up with the scroll, until the band is in the middle of the screen.
export default function init(root, { gsap, reduced }) {
  if (reduced) return;
  gsap.fromTo(root.querySelector('[data-photo]'), { scale: 1.12 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top bottom', end: 'center center', scrub: true },
  });
}
