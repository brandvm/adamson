// Product list. Arrival: heading, bar and each group fade in, rising 24px, once.
// Filters: group (buttons), type and search work together and are kept in the address (?group=&type=&q=).
// While filtering, the page is put back to the start of the list, so the results are right under the bar.
export default function init(root, { gsap, ScrollTrigger, lenis, reduced }) {
  const items = [...root.querySelectorAll('[data-item]')];
  let arrivals = [];
  if (!reduced) {
    gsap.set(items, { opacity: 0, y: 24 });
    arrivals = ScrollTrigger.batch(items, {
      start: 'top 85%', once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
    });
  }

  const bar = root.querySelector('.ad-products__bar');
  if (!bar) return;
  const chips = [...bar.querySelectorAll('.ad-products__chip')];
  const select = bar.querySelector('select');
  const input = bar.querySelector('input');
  const head = root.querySelector('.ad-products__head');
  const list = root.querySelector('.ad-products__groups');
  const groups = [...root.querySelectorAll('.ad-products__group')];
  const none = root.querySelector('.ad-products__none');
  const count = root.querySelector('.ad-products__count');
  const summary = count.textContent;
  const params = new URLSearchParams(location.search);
  let group = chips.some((c) => c.dataset.group === params.get('group')) ? params.get('group') : '';

  const goTo = (y) => { if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo({ top: y, behavior: 'instant' }); };
  /** Where the bar sticks with the header away: 0, or higher on phones, where only the buttons stay. */
  const barTop = () => { const css = getComputedStyle(bar); return parseFloat(css.top) - parseFloat(css.getPropertyValue('--top')) * parseFloat(css.fontSize); };

  const show = () => {
    const type = select ? select.value : '';
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const searching = !!type || words.length > 0;
    let total = 0;
    groups.forEach((g) => {
      let found = 0;
      g.querySelectorAll('.ad-products__tile').forEach((tile) => {
        const { type: own, text } = tile.dataset; // photo and drawing tiles have neither: they go while searching
        const match = !searching || (!!text && (!type || own === type) && words.every((w) => text.includes(w)));
        tile.hidden = !match;
        if (match && text) found += 1;
      });
      g.hidden = !found || (!!group && g.dataset.group !== group);
      g.querySelector('.ad-products__grid').scrollLeft = 0;
      if (!g.hidden) total += found;
    });
    root.classList.toggle('is-searching', searching);
    chips.forEach((c) => {
      c.setAttribute('aria-pressed', String(c.dataset.group === group));
      if (c.dataset.group === group) c.parentElement.scrollLeft = c.offsetLeft - (c.parentElement.offsetWidth - c.offsetWidth) / 2; // phones: a row to swipe
    });
    none.hidden = total > 0;
    count.textContent = searching || group ? `${total} ${total === 1 ? root.dataset.one : root.dataset.many}` : summary;
  };

  const filter = () => {
    // Groups that haven't arrived yet must not stay invisible
    arrivals.forEach((t) => t.kill());
    gsap.killTweensOf(items);
    gsap.set(items, { clearProps: 'transform,opacity' });

    // Further down the list: back to its start. The last step is downwards, so the header stays out of the way.
    const top = scrollY + head.getBoundingClientRect().bottom + parseFloat(getComputedStyle(bar).marginTop) - barTop();
    const below = scrollY > top;
    show();
    if (below) goTo(top - 2);

    const url = new URL(location.href);
    [['group', group], ['type', select?.value], ['q', input.value.trim()]].forEach(([key, value]) => { if (value) url.searchParams.set(key, value); else url.searchParams.delete(key); });
    history.replaceState(history.state, '', url);

    ScrollTrigger.refresh(); // the sections below have moved
    if (below) requestAnimationFrame(() => requestAnimationFrame(() => goTo(top)));
    if (!reduced) gsap.fromTo(list, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'none', overwrite: true, clearProps: 'opacity' });
  };

  chips.forEach((chip) => chip.addEventListener('click', () => { group = chip.dataset.group; filter(); }));
  select?.addEventListener('change', filter);
  input.addEventListener('input', filter);
  none.querySelector('button').addEventListener('click', () => { group = ''; if (select) select.value = ''; input.value = ''; filter(); chips[0].focus({ preventScroll: true }); });

  if (select && [...select.options].some((o) => o.value === params.get('type'))) select.value = params.get('type');
  input.value = params.get('q') ?? '';
  if (group || select?.value || input.value) show();
}
