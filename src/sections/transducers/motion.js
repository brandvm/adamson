// Transducers: header and cards fade in, rising 24px, one after another, once. Then the M140's band grows from 300 Hz
// to 4 kHz on its scale, once: it shows which part of the range the driver covers.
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

  // On phones the third card is off to the side: wait until it is really seen
  const band = root.querySelector('[data-band]');
  gsap.set(band, { clipPath: 'inset(0 100% 0 0)' });
  new IntersectionObserver((entries, io) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    gsap.to(band, { clipPath: 'inset(0 0% 0 0)', duration: 1.4, delay: 0.4, ease: 'power2.inOut', clearProps: 'clipPath' });
  }, { threshold: 0.6 }).observe(band.closest('.ad-trans__drawing'));
}
