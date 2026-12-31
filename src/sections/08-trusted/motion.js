// Trusted by top engineers: the header and cards rise in once as they reach the screen, the
// feature photo settles from a slight zoom and drifts up with the scroll (parallax). Hovers are CSS (section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  const media = root.querySelector('.ad-trust__media');
  const photo = root.querySelector('.ad-trust__photo');
  const parts = root.querySelectorAll('[data-reveal]');

  // 1 · Reveal: rise 40px and fade in, 0.1s apart
  gsap.set(parts, { opacity: 0, y: 40 });
  gsap.set(photo, { scale: 1.12, transformOrigin: '50% 30%' });
  ScrollTrigger.batch(parts, {
    start: 'top 85%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 });
      // 2 · The photo settles from 112% as its card comes in
      if (batch.some((el) => el.contains(photo))) gsap.to(photo, { scale: 1, duration: 1.8, ease: 'power3.out' });
    },
  });

  // 3 · Parallax: the photo moves up 3em (48px at 1680) while the card crosses the screen. Its
  // bottom edge sits under the dark end of the gradient, so the move never shows a seam.
  gsap.fromTo(media, { y: 0 }, {
    y: '-3em', ease: 'none',
    scrollTrigger: { trigger: media.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
  });
}
