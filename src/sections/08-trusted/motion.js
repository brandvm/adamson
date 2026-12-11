// Trusted by top engineers: the header and cards rise in once as they reach the screen, the
// feature photo settles from a slight zoom and drifts up with the scroll (parallax), the stat
// counts up to 27 while its avatars slide in one by one. Hovers are CSS (section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  const media = root.querySelector('.ad-trust__media');
  const photo = root.querySelector('.ad-trust__photo');
  const stat = root.querySelector('.ad-trust__stat');
  const avatars = root.querySelectorAll('.ad-trust__avatar');
  const count = root.querySelector('.ad-trust__count');
  const parts = root.querySelectorAll('[data-reveal]');

  // 1 · Reveal: rise 40px and fade in, 0.1s apart
  gsap.set(parts, { opacity: 0, y: 40 });
  gsap.set(photo, { scale: 1.12, transformOrigin: '50% 30%' });
  gsap.set(avatars, { opacity: 0, x: -12 });
  ScrollTrigger.batch(parts, {
    start: 'top 85%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 });
      // 2 · The photo settles from 112% as its card comes in
      if (batch.some((el) => el.contains(photo))) gsap.to(photo, { scale: 1, duration: 1.8, ease: 'power3.out' });
      // 3 · Stat: avatars slide in, 27 counts up
      if (batch.includes(stat)) {
        const delay = 0.1 * batch.indexOf(stat) + 0.2;
        gsap.to(avatars, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay });
        const end = Number(count.dataset.count), n = { v: 0 };
        count.textContent = '0';
        gsap.to(n, {
          v: end, duration: 1.6, ease: 'power2.out', delay,
          onUpdate: () => { count.textContent = String(Math.round(n.v)); },
        });
      }
    },
  });

  // 4 · Parallax: the photo moves up 3em (48px at 1680) while the card crosses the screen. Its
  // bottom edge sits under the dark end of the gradient, so the move never shows a seam.
  gsap.fromTo(media, { y: 0 }, {
    y: '-3em', ease: 'none',
    scrollTrigger: { trigger: media.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
  });
}
