// Feature list: one feature is open at a time (the movement is CSS, section.css). Header, list and picture arrive
// like the other sections.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const rows = [...root.querySelectorAll('.ad-features__row')];
  let settle;
  rows.forEach((row) => {
    row.querySelector('button')?.addEventListener('click', () => {
      rows.forEach((r) => {
        r.classList.toggle('is-open', r === row);
        r.querySelector('button')?.setAttribute('aria-expanded', String(r === row));
      });
      clearTimeout(settle);
      settle = setTimeout(() => ScrollTrigger.refresh(), 600); // the sections below have moved
    });
  });

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
