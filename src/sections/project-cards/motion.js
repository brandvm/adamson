// Project cards: filter and cards fade in, rising 24px, as they are reached. Once.
// Filter by application (the new selection fades in) and Load more (the added cards fade in). Without this script every project shows.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const $$ = (s) => [...root.querySelectorAll(s)];
  const cards = $$('.ad-projects__card');
  const chips = $$('.ad-projects__chip');
  const grid = root.querySelector('.ad-projects__grid');
  const none = root.querySelector('.ad-projects__none');
  const more = root.querySelector('.ad-projects__more');
  const phone = matchMedia('(max-width: 991px)'); // a row to swipe there: all projects at once, no Load more
  let tag = '';
  let all = false;

  const show = () => {
    const match = cards.filter((c) => !tag || c.dataset.tag === tag);
    const shown = all || phone.matches ? match : match.slice(0, +root.dataset.first);
    cards.forEach((c) => { c.hidden = !shown.includes(c); });
    more.hidden = shown.length === match.length;
    none.hidden = match.length > 0;
    root.querySelector('.ad-projects__count').textContent = `${match.length} ${match.length === 1 ? 'project' : 'projects'}`;
  };
  const choose = (t) => {
    if (t === tag) return;
    tag = t;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.tag === t)));
    show();
    grid.scrollLeft = 0;
    if (!reduced) gsap.fromTo(grid, { opacity: 0 }, { opacity: 1, duration: 0.4, overwrite: true, clearProps: 'opacity' });
    // The filter stays in view while scrolling: a shorter list starts at its top again
    const bar = root.querySelector('.ad-projects__bar');
    if (!phone.matches && grid.getBoundingClientRect().top < bar.getBoundingClientRect().bottom) root.scrollIntoView();
    ScrollTrigger.refresh();
  };
  chips.forEach((c) => c.addEventListener('click', () => choose(c.dataset.tag)));
  none.querySelector('button').addEventListener('click', () => { choose(''); chips[0].focus({ preventScroll: true }); });
  more.addEventListener('click', () => {
    const before = cards.filter((c) => !c.hidden);
    all = true;
    show();
    const added = cards.filter((c) => !c.hidden && !before.includes(c));
    if (!reduced) gsap.fromTo(added, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, overwrite: true, clearProps: 'transform,opacity' });
    added[0]?.querySelector('a').focus({ preventScroll: true }); // the button is gone, so go on from the first new project
    ScrollTrigger.refresh();
  });
  phone.addEventListener('change', show);
  show();

  if (reduced) return;
  const items = $$('[data-item]').filter((el) => !el.hidden);
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
