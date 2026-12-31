// Overview: photo, statement, facts and button fade in, rising 24px, one after another. Once.
// The photo link scrolls smoothly to the next section. Hover is plain CSS (section.css).
export default function init(root, { gsap, ScrollTrigger, lenis, reduced }) {
  root.querySelector('[data-next]').addEventListener('click', (e) => {
    if (!lenis) return; // the browser's own jump
    e.preventDefault();
    const end = root.querySelector('#after-overview');
    end.focus({ preventScroll: true }); // Tab continues from the next section
    lenis.scrollTo(end, { duration: 1.4 });
  });
  if (reduced) return;

  // On phones they are stacked, so each waits until it comes into view
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
