// Footer: the four blocks of the top row (brand, the three link columns, newsletter) and the
// legal row rise 24px and fade in once, 0.08s apart, as the footer comes into view. As the brand
// block lands, the logo plays its "volume up" intro (CSS keyframes in section.css, started by
// adding .is-played). Hover states (links, socials, email field) are CSS only.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  const parts = root.querySelectorAll('[data-reveal]');
  const logo = root.querySelector('.ad-footer__logo-svg');
  gsap.set(parts, { opacity: 0, y: 24 });
  logo?.classList.add('is-waiting');
  ScrollTrigger.create({
    trigger: root,
    start: 'top 90%',
    once: true,
    onEnter: () => {
      gsap.to(parts, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08 });
      gsap.delayedCall(0.15, () => logo?.classList.replace('is-waiting', 'is-played'));
    },
  });
}
