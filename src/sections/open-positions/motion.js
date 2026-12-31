// Open positions: heading, filters and list fade in, rising 24px, one after another. Once.
// Filtering: roles that don't match close, the rest move up (the closing is plain CSS, section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const chips = [...root.querySelectorAll('.ad-jobs__chip')];
  const rows = [...root.querySelectorAll('.ad-jobs__row')];
  const input = root.querySelector('input');
  const status = root.querySelector('.ad-jobs__status');
  let team = '';
  let settle;

  const filter = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    rows.forEach((row) => {
      const show = (!team || row.dataset.team === team) && words.every((w) => row.dataset.text.includes(w));
      row.classList.toggle('is-out', !show);
      if (show) count += 1;
    });
    root.querySelector('.ad-jobs__none').hidden = count > 0;
    status.textContent = count ? `${count} ${count === 1 ? 'role' : 'roles'}` : '';
    clearTimeout(settle);
    settle = setTimeout(() => ScrollTrigger.refresh(), 600); // the sections below have moved
  };
  chips.forEach((chip) => chip.addEventListener('click', () => {
    team = chip.dataset.team;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    filter();
  }));
  input.addEventListener('input', filter);

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
