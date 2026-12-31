// Product card slider. The cards arrive from the side they scroll to, once, which shows that the row moves.
// After that nothing moves on its own: arrows, a mouse drag, a swipe or a trackpad move it card by card.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const row = root.querySelector('[data-row]');
  const items = [...row.children];
  const arrows = [...root.querySelectorAll('[data-step]')];
  const max = () => row.scrollWidth - row.clientWidth;
  const stops = () => items.map((i) => Math.min(i.offsetLeft - items[0].offsetLeft, max()));

  // ---- Moving the row ----
  let tween;
  let goal = null; // where the row is heading, so quick clicks add up
  const stop = () => { if (tween) tween.kill(); tween = null; goal = null; row.classList.remove('is-moving'); };
  const go = (to) => {
    stop();
    if (reduced) { row.scrollLeft = to; return; }
    goal = to;
    row.classList.add('is-moving'); // snapping would fight the tween
    tween = gsap.to(row, { scrollLeft: to, duration: 0.7, ease: 'power3.out', onComplete: stop });
  };
  const next = (dir) => {
    const from = goal ?? row.scrollLeft;
    const list = stops();
    return dir > 0 ? list.find((x) => x > from + 8) ?? max() : list.filter((x) => x < from - 8).pop() ?? 0;
  };
  const update = () => arrows.forEach((a) => {
    const end = a.dataset.step > 0 ? row.scrollLeft >= max() - 4 : row.scrollLeft <= 4;
    a.setAttribute('aria-disabled', end);
  });
  arrows.forEach((a) => a.addEventListener('click', () => { if (a.getAttribute('aria-disabled') !== 'true') go(next(+a.dataset.step)); }));
  row.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();

  // Sideways trackpad scrolling belongs to the row, not to the page's smooth scroll
  row.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.stopPropagation();
    stop();
  }, { passive: true });
  row.addEventListener('touchstart', stop, { passive: true });

  // ---- Mouse drag ----
  row.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button || max() < 4) return;
    const x0 = e.clientX;
    const from = row.scrollLeft;
    let dragged = false;
    let last = x0;
    let dir = 0;
    const move = (ev) => {
      if (!dragged && Math.abs(ev.clientX - x0) < 6) return;
      if (!dragged) { dragged = true; stop(); row.classList.add('is-moving', 'is-dragging'); }
      if (ev.clientX !== last) dir = ev.clientX < last ? 1 : -1;
      last = ev.clientX;
      row.scrollLeft = from - (ev.clientX - x0);
    };
    const up = () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      if (!dragged) return;
      // A drag must not open the card under the pointer
      addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true, signal: AbortSignal.timeout(50) });
      row.classList.remove('is-dragging');
      go(dir ? next(dir) : row.scrollLeft);
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  });

  // ---- Arrival, once ----
  if (reduced) return;
  const head = root.querySelector('[data-head]');
  const cards = root.querySelectorAll('[data-card]');
  gsap.set(head, { opacity: 0, y: 24 });
  gsap.set(cards, { opacity: 0, x: 96 });
  ScrollTrigger.create({ trigger: head, start: 'top 85%', once: true, onEnter: () => gsap.to(head, { opacity: 1, y: 0, duration: 0.8 }) });
  ScrollTrigger.create({
    trigger: row, start: 'top 85%', once: true,
    onEnter: () => gsap.to(cards, { opacity: 1, x: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform,opacity' }),
  });
}
