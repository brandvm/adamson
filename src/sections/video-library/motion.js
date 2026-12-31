// Video library: heading, filter and cards fade in, rising 24px, as they are reached. Once.
// Filter by group and the search field in the hero, combined; the new selection fades in.
export default function init(root, { gsap, ScrollTrigger, lenis, reduced }) {
  const $$ = (s) => [...root.querySelectorAll(s)];
  const search = document.querySelector('[data-section="search-hero"] input');
  const chips = $$('.ad-vlib__chip');
  const groups = $$('.ad-vlib__group').map((el) => ({ el, id: el.dataset.group, grid: el.querySelector('ul'), cards: [...el.querySelectorAll('.ad-vlib__card')] }));
  const list = root.querySelector('.ad-vlib__groups');
  const none = root.querySelector('.ad-vlib__none');
  const title = root.querySelector('.ad-vlib__title');
  let group = '';

  const filter = () => {
    const words = (search?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    let changed = false;
    groups.forEach((g) => {
      let here = 0;
      g.cards.forEach((card) => {
        const show = (!group || group === g.id) && words.every((w) => card.dataset.text.includes(w));
        if (card.hidden === show) changed = true;
        card.hidden = !show;
        if (show) here += 1;
      });
      g.el.hidden = !here;
      if (changed) g.grid.scrollLeft = 0; // phones: the row starts at its first video again
      count += here;
    });
    if (!changed) return;
    none.hidden = count > 0;
    root.querySelector('.ad-vlib__status').textContent = count ? `${count} ${count === 1 ? 'video' : 'videos'}` : 'No videos match';
    if (!reduced) gsap.fromTo(list, { opacity: 0 }, { opacity: 1, duration: 0.4, overwrite: true, clearProps: 'opacity' });
    ScrollTrigger.refresh(); // everything below has moved
  };
  const choose = (id) => {
    group = id;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.group === id)));
    filter();
  };
  chips.forEach((c) => c.addEventListener('click', () => choose(c.dataset.group)));
  none.querySelector('button').addEventListener('click', () => {
    choose('');
    if (search?.value) { search.value = ''; search.dispatchEvent(new Event('input', { bubbles: true })); }
    title.focus({ preventScroll: true });
  });
  search?.addEventListener('input', filter);
  // Enter in the hero's field goes to the results
  search?.form.addEventListener('submit', () => {
    if (lenis) lenis.scrollTo(root); else root.scrollIntoView();
    title.focus({ preventScroll: true });
  });
  if (search?.value) filter(); // browsers restore typed text on reload

  if (reduced) return;
  const items = $$('[data-item]');
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
