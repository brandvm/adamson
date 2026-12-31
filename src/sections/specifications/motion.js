// Specifications: the tabs. The new content fades in from the side of the tab that was pressed (0.35s).
// Any link to a tab's address (#downloads in the hero) opens it and scrolls to the section, also from another page.
export default function init(root, { gsap, ScrollTrigger, lenis, reduced }) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => root.querySelector(`#${t.getAttribute('aria-controls')}`));
  let open = 0;

  const show = (i, animate = !reduced) => {
    if (i === open) return;
    const dir = i > open ? 1 : -1;
    open = i;
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
      panels[n].hidden = n !== i;
    });
    // Clears a fade that was cut short by a quick second click
    gsap.killTweensOf(panels);
    gsap.set(panels, { clearProps: 'transform,opacity' });
    if (animate) gsap.from(panels[i], { opacity: 0, x: 24 * dir, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' });
    ScrollTrigger.refresh(); // the sections below have moved
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = (to + tabs.length) % tabs.length;
      show(next);
      tabs[next].focus();
    });
  });

  // ---- Links to a tab ----
  const openHash = (hash, smooth) => {
    const i = panels.findIndex((p) => `#${p.id}` === hash);
    if (i < 0) return false;
    show(i, false);
    if (lenis) lenis.scrollTo(root, smooth ? { duration: 1.4 } : { immediate: true, force: true });
    else root.scrollIntoView();
    return true;
  };
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || link.hash.length < 2 || e.metaKey || e.ctrlKey || e.shiftKey || !openHash(link.hash, true)) return;
    e.preventDefault();
    history.pushState(null, '', link.hash);
    tabs[open].focus({ preventScroll: true }); // keyboard users carry on from the open tab
  });
  addEventListener('hashchange', () => openHash(location.hash, true));
  if (location.hash) addEventListener('load', () => openHash(location.hash, false), { once: true });

  // ---- Arrival, once ----
  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
