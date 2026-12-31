// Header: hide on scroll down, show on scroll up, glass background after 40px, a light version
// (dark text on white glass) while a [data-theme="light"] section is under the bar, the drop-down
// menus (hover, touch, keyboard), search and the phone menu. All movement is CSS; this only sets classes.
// Runs with or without Lenis (ScrollTrigger reads the real scroll position).
export default function init(root, { ScrollTrigger, lenis }) {
  const $$ = (s, el = root) => [...el.querySelectorAll(s)];
  const bar = root.querySelector('.ad-header__bar');
  const lights = [...document.querySelectorAll('[data-theme="light"]')];
  const panels = $$('.ad-header__surface, .ad-mega, .ad-header__langs');
  const theme = () => {
    const y = bar.offsetHeight / 2;
    const light = lights.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
    root.classList.toggle('is-light', light);
    // The menus are white with the white bar; once scrolled, bar and menus are black
    const white = light && !root.classList.contains('is-scrolled');
    panels.forEach((p) => { p.dataset.theme = white ? 'light' : 'dark'; });
  };

  // ---- Drop-down menus ----
  const items = $$('.ad-header__item');
  let current = null;
  let timer = 0;
  const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

  const setCategory = (cat) => {
    const list = cat.parentElement;
    $$('[data-cat]', list).forEach((c) => c.classList.toggle('is-active', c === cat));
    list.classList.add('has-active');
  };
  // One size (--mega-w, --mega-h on the bar) drives the surface and the edge every panel is cut to
  const surface = root.querySelector('.ad-header__surface');
  const panelOf = (item) => item.querySelector('.ad-mega');
  const instantly = (el, fn) => { el.style.transition = 'none'; fn(); el.getBoundingClientRect(); el.style.transition = ''; };
  const place = (el, dx, dy) => { el.style.setProperty('--dx', dx); el.style.setProperty('--dy', dy); };
  const fit = (panel) => { bar.style.setProperty('--mega-w', `${panel.offsetWidth}px`); bar.style.setProperty('--mega-h', `${panel.offsetHeight}px`); };
  const inView = (el) => { const c = getComputedStyle(el); return c.visibility === 'visible' && c.opacity > 0.05; };
  let last = null; // the menu shown before this one: it may still be fading out

  function show(item) {
    clearTimeout(timer);
    if (item === current) return;
    const before = current || (last && inView(surface) ? last : null);
    const from = before && before !== item ? panelOf(before) : null;
    const to = item && panelOf(item);
    if (to) {
      const visible = inView(to); // still fading out: carry on from there
      if (!visible) { const first = to.querySelector('[data-cat]'); if (first) setCategory(first); }
      if (from) {
        // One menu to the next: the content slides the way you moved
        const dir = items.indexOf(item) > items.indexOf(before) ? 1 : -1;
        if (!visible) instantly(to, () => place(to, `${dir * 2}em`, '0em'));
        place(from, `${dir * -2}em`, '0em');
        fit(to);
      } else if (!visible) {
        instantly(to, () => place(to, '0em', '-0.5em'));
        instantly(bar, () => fit(to));
      } else fit(to);
      last = item;
    } else if (current) place(panelOf(current), '0em', '-0.5em');
    root.classList.toggle('is-switching', !!(from && to));
    current = item;
    items.forEach((i) => {
      i.classList.toggle('is-open', i === item);
      i.querySelector('[data-toggle]').setAttribute('aria-expanded', String(i === item));
    });
    surface.classList.toggle('is-open', !!item);
    root.classList.toggle('is-open', !!item);
  }
  addEventListener('resize', () => { if (current) instantly(bar, () => fit(panelOf(current))); });

  const searchItem = root.querySelector('[data-menu="search"]');
  items.forEach((item) => {
    const link = item.querySelector('.ad-header__link');
    const toggle = item.querySelector('[data-toggle]');
    let touch = false;
    let hovered = -1000;
    toggle.addEventListener('click', (e) => {
      // Hovering just opened it and the click lands a moment later: don't close it again
      if (e.detail && current === item && performance.now() - hovered < 400) return;
      show(current === item ? null : item);
      if (current === searchItem) searchItem.querySelector('input').focus({ preventScroll: true });
    });
    item.addEventListener('focusout', (e) => { if (current === item && e.relatedTarget && !item.contains(e.relatedTarget)) show(null); });
    // Search opens and closes by click only: the pointer may rest anywhere while someone types
    if (item === searchItem) { item.addEventListener('pointerenter', () => clearTimeout(timer)); return; }

    // Short waits: opening ignores a pointer passing through, closing forgives a slip off the panel
    item.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') later(() => { show(item); hovered = performance.now(); }, current === searchItem ? 300 : 100); });
    item.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'mouse') return; if (current === searchItem) clearTimeout(timer); else later(() => show(null), 250); });
    // Touch: the first tap opens, the second follows the link
    link.addEventListener('pointerdown', (e) => { touch = e.pointerType !== 'mouse'; });
    link.addEventListener('click', (e) => { if (touch && current !== item) { e.preventDefault(); show(item); } touch = false; });

    $$('[data-cat]', item).forEach((cat) => {
      const row = cat.querySelector('.ad-menu__row');
      let wait = 0;
      let tapped = false;
      const cancel = () => clearTimeout(wait);
      // Heading right, towards the open series list, crosses other rows: wait before switching
      row.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || cat.classList.contains('is-active')) return;
        cancel();
        const open = cat.parentElement.classList.contains('has-active');
        if (open && e.movementX > Math.abs(e.movementY) * 0.4) wait = setTimeout(() => setCategory(cat), 180);
        else setCategory(cat);
      });
      row.addEventListener('pointerleave', cancel);
      row.addEventListener('focus', () => { if (row.matches(':focus-visible')) setCategory(cat); });
      row.addEventListener('pointerdown', (e) => { tapped = e.pointerType !== 'mouse' && !cat.classList.contains('is-active'); });
      row.addEventListener('click', (e) => { if (tapped) { e.preventDefault(); setCategory(cat); } tapped = false; });
    });
  });

  // ---- Search ----
  // Every typed word must start a word of the name or of its extra words ("line arr", "spec").
  // Best match first: name starts with it, then a word of the name does, then the extra words.
  const plain = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f™®]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  $$('[data-search]').forEach((form) => {
    const input = form.querySelector('input');
    const status = form.querySelector('.ad-search__status');
    const quick = form.querySelector('[data-quick]');
    const none = form.querySelector('[data-none]');
    const holder = quick.parentElement;
    const groups = $$('[data-group]', form).map((el) => ({
      el,
      list: el.querySelector('ul'),
      items: $$('[data-result]', el).map((li) => ({ li, name: plain(li.querySelector('.ad-search__label').textContent), words: plain(li.dataset.result) })),
    }));
    const score = (it, q) => {
      if (it.name.startsWith(q) || it.name.replaceAll(' ', '').startsWith(q.replaceAll(' ', ''))) return 3;
      const starts = (text, w) => ` ${text}`.includes(` ${w}`);
      const terms = q.split(' ');
      if (terms.every((w) => starts(it.name, w))) return 2;
      return terms.every((w) => starts(it.name, w) || starts(it.words, w)) ? 1 : 0;
    };
    const links = () => $$('a', holder).filter((a) => a.offsetParent);
    const render = () => {
      const q = plain(input.value);
      const typed = input.value.trim() !== '';
      let count = 0;
      groups.forEach((g) => {
        g.items.forEach((it) => { it.score = q ? score(it, q) : 0; it.li.hidden = !it.score; });
        const hits = g.items.filter((it) => it.score).sort((a, b) => b.score - a.score);
        hits.slice(5).forEach((it) => { it.li.hidden = true; }); // five per group is plenty to scan
        hits.forEach((it) => g.list.append(it.li));
        g.best = hits.length ? hits[0].score : 0;
        g.el.hidden = !hits.length;
        count += Math.min(5, hits.length);
      });
      [...groups].sort((a, b) => b.best - a.best).forEach((g) => holder.append(g.el));
      quick.hidden = typed;
      none.hidden = !typed || count > 0;
      form.querySelector('[data-term]').textContent = input.value.trim();
      status.textContent = typed ? `${count} result${count === 1 ? '' : 's'}` : '';
    };
    input.addEventListener('input', () => {
      const panel = form.closest('.ad-mega');
      if (!panel) { render(); return; }
      render();
      fit(panel); // grows or shrinks to the new list, uncovering it on the way
    });
    form.addEventListener('submit', (e) => { e.preventDefault(); if (input.value.trim() && none.hidden) links()[0]?.click(); });
    form.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const all = [input, ...links()];
      const next = all[all.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1)];
      if (next) { e.preventDefault(); next.focus(); }
    });
  });

  // ---- Language list ----
  const langs = $$('[data-lang]');
  const setLang = (el, on) => { el.classList.toggle('is-open', on); el.querySelector('button').setAttribute('aria-expanded', String(on)); };
  langs.forEach((el) => {
    el.querySelector('button').addEventListener('click', () => setLang(el, !el.classList.contains('is-open')));
    el.addEventListener('focusout', (e) => { if (e.relatedTarget && !el.contains(e.relatedTarget)) setLang(el, false); });
    el.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => { if (a.getAttribute('href') === '#') { e.preventDefault(); setLang(el, false); } }));
  });

  // ---- Phone menu ----
  const burger = root.querySelector('.ad-header__burger');
  const finder = root.querySelector('.ad-header__search--phone');
  let opener = burger;
  const phone = root.querySelector('.ad-phone');
  const levels = $$('.ad-phone__level');
  const behind = document.querySelectorAll('.ad-main, .ad-footer');
  let phoneOpen = false;
  const depth = (id) => (id === 'main' ? 0 : id.includes('-') ? 2 : 1);
  function go(id, focus = true) {
    const from = levels.find((l) => l.classList.contains('is-current'));
    const to = levels.find((l) => l.dataset.level === id);
    levels.forEach((l) => {
      l.classList.toggle('is-current', l === to);
      l.classList.toggle('is-behind', depth(l.dataset.level) < depth(id));
    });
    to.scrollTop = 0;
    if (!focus) return;
    // Going in: the back button. Coming back: the row you left from.
    const target = depth(id) > depth(from.dataset.level) ? to.querySelector('.ad-phone__back') : to.querySelector(`[data-to="${from.dataset.level}"]`);
    target?.focus({ preventScroll: true });
  }
  function setPhone(on, level = 'main') {
    if (on === phoneOpen) return;
    phoneOpen = on;
    if (on) {
      levels.forEach((l) => { l.style.transition = 'none'; }); // already in place when the menu fades in
      go(level, false);
      phone.getBoundingClientRect();
      levels.forEach((l) => { l.style.transition = ''; });
    }
    finder.setAttribute('aria-expanded', String(on && level === 'search'));
    root.classList.remove('is-hidden');
    root.classList.toggle('is-open', on);
    root.classList.toggle('is-phone-open', on);
    burger.setAttribute('aria-expanded', String(on));
    burger.setAttribute('aria-label', on ? 'Close menu' : 'Menu');
    document.documentElement.classList.toggle('ad-menu-lock', on);
    behind.forEach((el) => { el.inert = on; });
    langs.forEach((l) => setLang(l, false));
    if (lenis) on ? lenis.stop() : lenis.start();
  }
  burger.addEventListener('click', () => { opener = phoneOpen ? opener : burger; setPhone(!phoneOpen); });
  finder.addEventListener('click', () => {
    opener = finder;
    setPhone(true, 'search');
    phone.querySelector('.ad-search__input').focus({ preventScroll: true });
  });
  $$('[data-to]').forEach((b) => b.addEventListener('click', () => go(b.dataset.to)));
  phone.addEventListener('click', (e) => { if (e.target.closest('a[href*="#"]')) setPhone(false); }); // links within the same page
  matchMedia('(min-width: 992px)').addEventListener('change', () => { setPhone(false); show(null); });

  // ---- Closing ----
  document.addEventListener('pointerdown', (e) => {
    if (current && !current.contains(e.target)) show(null);
    langs.forEach((l) => { if (!l.contains(e.target)) setLang(l, false); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const lang = langs.find((l) => l.classList.contains('is-open'));
    if (lang) { setLang(lang, false); lang.querySelector('button').focus(); }
    else if (current) { const t = current.querySelector('[data-toggle]'); if (current.contains(document.activeElement)) t.focus(); show(null); }
    else if (phoneOpen) {
      const back = phone.querySelector('.is-current .ad-phone__back');
      if (back) go(back.dataset.to); else { setPhone(false); opener.focus(); }
    }
  });
  // Back button of the browser restores the page as it was left: start closed
  addEventListener('pageshow', (e) => { if (e.persisted) { show(null); setPhone(false); } });

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate(self) {
      if (phoneOpen) return;
      const y = self.scroll();
      root.classList.toggle('is-scrolled', y > 40);
      // Keep it visible near the top; otherwise follow scroll direction
      const hide = y > 200 && self.direction === 1;
      if (hide) { show(null); langs.forEach((l) => setLang(l, false)); }
      root.classList.toggle('is-hidden', hide);
      theme();
    },
  });
  theme();
}
