// File library. No scroll effects beyond the usual fade in; the rest is the filtering.
//   Products (a family, or models inside it) · file types · the words typed in the hero's search field: all combined.
//   Files that don't match close, the rest move up (plain CSS, section.css).
//   A link can open the page filtered: downloads?product=e-series, downloads?product=vgt
export default function init(root, { gsap, ScrollTrigger, lenis, reduced }) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const search = document.querySelector('[data-section="search-hero"] input');
  const list = $('.ad-files__list');
  const rows = $$('.ad-files__row');
  const tags = $('.ad-files__tags');
  const title = $('.ad-files__title');
  const picks = $$('.ad-files__pick input');
  const boxes = $$('.ad-files__filters input');
  const families = $$('.ad-files__family').map((el) => ({
    el, name: el.dataset.family, box: el.querySelector('[data-kind="family"]'), models: [...el.querySelectorAll('[data-kind="model"]')], more: el.querySelector('.ad-files__more'),
  }));
  const plural = (n) => `${n} ${n === 1 ? 'file' : 'files'}`;
  let settle;

  const expand = (f, open) => { if (f.more) { f.more.setAttribute('aria-expanded', String(open)); f.el.classList.toggle('is-open', open); } };

  const typeSearch = (value) => { search.value = value; search.dispatchEvent(new Event('input', { bubbles: true })); };

  const filter = () => {
    const typed = search?.value.trim() ?? '';
    const words = typed.toLowerCase().split(/\s+/).filter(Boolean);
    const on = families.filter((f) => f.box.checked).map((f) => ({ name: f.name, models: f.models.filter((m) => m.checked).map((m) => m.value) }));
    const types = boxes.filter((b) => b.dataset.kind === 'type' && b.checked).map((b) => b.value);

    let count = 0;
    rows.forEach((row) => {
      const { family, models, type, text } = row.dataset;
      const product = !on.length || !family || on.some((f) => f.name === family && (!f.models.length || !models || f.models.some((m) => models.split('|').includes(m))));
      const show = product && (!types.length || types.includes(type)) && words.every((w) => text.includes(w));
      row.classList.toggle('is-out', !show);
      if (show) count += 1;
    });

    // Title: the one product chosen, what was searched, or all
    const models = on.flatMap((f) => f.models);
    const one = on.length === 1 && models.length < 2 ? models[0] ?? on[0].name : '';
    title.textContent = one || (on.length ? 'Selected products' : typed ? `Results for “${typed}”` : 'All files');
    $('.ad-files__count').textContent = `${models.length && one ? `${on[0].name}  ·  ` : ''}${plural(count)}`;
    $('.ad-files__total').textContent = count === rows.length ? `Showing all ${plural(count)}` : count ? `Showing ${count} of ${plural(rows.length)}` : 'No files match';
    $('.ad-files__none').hidden = count > 0;

    // One tag for each filter in use
    const chosen = boxes.filter((b) => b.checked);
    const tag = (label, remove) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ad-files__tag';
      b.textContent = `${label}  ×`;
      b.setAttribute('aria-label', `Remove filter: ${label}`);
      b.addEventListener('click', () => { remove(); title.focus({ preventScroll: true }); }); // the tag is gone, so focus needs a new place
      return b;
    };
    tags.replaceChildren(...chosen.map((b) => tag(b.value, () => { b.checked = false; changed(b); })));
    if (typed) tags.append(tag(`Search: ${typed}`, () => typeSearch('')));
    tags.hidden = !tags.children.length;
    if (!tags.hidden) {
      const all = document.createElement('button');
      all.type = 'button';
      all.className = 'ad-files__clear';
      all.textContent = 'Clear all';
      all.addEventListener('click', clear);
      tags.append(all);
    }
    $('[data-on]').textContent = chosen.length ? ` (${chosen.length})` : '';

    clearTimeout(settle);
    settle = setTimeout(() => ScrollTrigger.refresh(), 600); // the sections below have moved
  };

  // A model belongs to its family: choosing one chooses the family too, and leaving the family drops its models
  function changed(box) {
    const f = families.find((x) => x.box === box || x.models.includes(box));
    if (f && box === f.box) { if (!box.checked) f.models.forEach((m) => { m.checked = false; }); else expand(f, true); }
    if (f && box !== f.box && box.checked) { f.box.checked = true; expand(f, true); }
    filter();
  }
  function clear() {
    boxes.forEach((b) => { b.checked = false; });
    if (search?.value) typeSearch(''); else filter();
    title.focus({ preventScroll: true });
  }

  boxes.forEach((b) => b.addEventListener('change', () => changed(b)));
  families.forEach((f) => f.more?.addEventListener('click', () => expand(f, f.more.getAttribute('aria-expanded') === 'false')));
  $('[data-clear]').addEventListener('click', clear);
  search?.addEventListener('input', filter);
  // Enter in the hero's field goes to the results
  search?.form.addEventListener('submit', () => {
    if (lenis) lenis.scrollTo(root); else root.scrollIntoView();
    title.focus({ preventScroll: true });
  });

  // Phones: the filters are behind a button
  const open = $('.ad-files__open');
  open.addEventListener('click', () => {
    const show = open.getAttribute('aria-expanded') === 'false';
    open.setAttribute('aria-expanded', String(show));
    $('.ad-files__side').classList.toggle('is-open', show);
    ScrollTrigger.refresh();
  });

  // Sort
  const kb = (s) => { const [n, unit] = s.split(' '); return unit ? n * (unit === 'MB' ? 1024 : 1) : Infinity; }; // unknown sizes last
  const by = {
    type: (a, b) => a.dataset.order - b.dataset.order,
    name: (a, b) => a.dataset.title.localeCompare(b.dataset.title, 'en', { numeric: true }),
    size: (a, b) => { const x = kb(a.dataset.size); const y = kb(b.dataset.size); return x === y ? 0 : x - y; },
  };
  const sort = (key) => list.append(...[...rows].sort(by[key]));
  $('.ad-files__sort').addEventListener('change', (e) => {
    sort(e.target.value);
    if (!reduced) gsap.fromTo(list, { opacity: 0 }, { opacity: 1, duration: 0.4, clearProps: 'opacity' });
  });
  sort('type');

  // Choosing several files. What was chosen stays chosen when the filters change.
  const count = () => {
    const n = picks.filter((p) => p.checked).length;
    $('[data-picked]').textContent = n ? ` (${n})` : '';
    $('.ad-files__selected').disabled = !n;
  };
  picks.forEach((p) => p.addEventListener('change', count));
  count(); // browsers restore ticked boxes on reload

  // Filters taller than the screen stay put by their bottom edge, shorter ones by their top (section.css)
  const side = $('.ad-files__side');
  new ResizeObserver(() => side.style.setProperty('--h', `${side.offsetHeight}px`)).observe(side);

  const product = new URLSearchParams(location.search).get('product')?.toLowerCase();
  const asked = product && (families.find((f) => f.el.dataset.slug === product)?.box ?? boxes.find((b) => b.dataset.slug === product));
  if (asked) { asked.checked = true; changed(asked); } else filter();

  if (reduced) return;
  const items = $$('[data-item]');
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
