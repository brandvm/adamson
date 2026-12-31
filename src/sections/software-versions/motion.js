// Software & firmware: heading and table fade in, rising 24px, once. The search field in the hero filters the table:
// software that doesn't match closes, the rest moves up (plain CSS, section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const search = document.querySelector('[data-section="search-hero"] input');
  const rows = [...root.querySelectorAll('.ad-versions__row')];
  const none = root.querySelector('.ad-versions__none');
  let settle;
  const filter = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = rows.filter((row) => {
      const show = words.every((w) => row.dataset.text.includes(w));
      row.classList.toggle('is-out', !show);
      return show;
    });
    none.textContent = shown.length ? '' : `No software or firmware matches “${search.value.trim()}”.`;
    clearTimeout(settle);
    settle = setTimeout(() => ScrollTrigger.refresh(), 600); // the section below has moved
  };
  search?.addEventListener('input', filter);
  if (search?.value) filter(); // browsers restore typed text on reload

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
