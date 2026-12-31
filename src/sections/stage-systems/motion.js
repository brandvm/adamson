// System breakdown: the tabs. The new stage fades in from the side of the tab that was pressed (0.35s), as in Specifications.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => root.querySelector(`#${t.getAttribute('aria-controls')}`));
  let open = 0;

  const show = (i) => {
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
    if (!reduced) gsap.from(panels[i], { opacity: 0, x: 24 * dir, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' });
    ScrollTrigger.refresh(); // on phones the sections below have moved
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

  // ---- Arrival, once ----
  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
