// Timeline: the arrows (or a horizontal swipe, or ← → while focus is in the section) step through
// the milestones. Stepping sets each year's row (data-depth + --d), and CSS slides the column and
// cross-fades the colours; the text swaps and the counter rolls. On first view the parts rise in,
// and the year column drifts a little with the scroll.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const years = [...root.querySelectorAll('.ad-tl__year')];
  const texts = [...root.querySelectorAll('.ad-tl__text')];
  const [prev, next] = root.querySelectorAll('.ad-tl__arrow');
  const current = root.querySelector('.ad-tl__current');
  const stage = root.querySelector('.ad-tl__stage');
  const total = texts.length;
  let index = 0;

  const depth = (d) => (d < 0 ? 'past' : d === 0 ? 'now' : d === 1 ? 'next' : 'far');

  const render = (dir) => {
    stage.dataset.index = String(index);
    years.forEach((y, k) => {
      y.dataset.depth = depth(k - index);
      y.style.setProperty('--d', String(Math.max(k - index, 0)));
    });
    texts.forEach((t, k) => {
      const on = k === index;
      if (on && !t.classList.contains('is-active') && !reduced) {
        // Start the entering text below its place, then let the transition bring it up
        t.classList.add('is-entering');
        t.getBoundingClientRect();
        t.classList.remove('is-entering');
      }
      t.classList.toggle('is-active', on);
      t.inert = !on;
      if (on) t.removeAttribute('aria-hidden'); else t.setAttribute('aria-hidden', 'true');
    });
    const label = String(index + 1).padStart(2, '0');
    if (reduced || !dir) current.textContent = label;
    else {
      // Counter: the old number slides out and the new one in, in the direction of travel
      gsap.timeline()
        .to(current, { yPercent: -40 * dir, opacity: 0, duration: 0.2, ease: 'power2.in' })
        .call(() => { current.textContent = label; })
        .fromTo(current, { yPercent: 40 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
    }
    prev.disabled = index === 0;
    next.disabled = index === total - 1;
  };

  const step = (dir) => {
    const to = Math.min(total - 1, Math.max(0, index + dir));
    if (to === index) return;
    index = to;
    render(dir);
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
  });

  // Horizontal swipe (touch / pen) steps; vertical drags keep scrolling the page
  let swipe = null;
  stage.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') swipe = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  stage.addEventListener('pointerup', (e) => {
    const s = swipe; swipe = null;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1);
  });
  stage.addEventListener('pointercancel', () => { swipe = null; });

  render(0);
  if (reduced) return;

  // ---- Reveal on first view: years rise from the bottom one after another, then label, text, controls
  const yearsWrap = root.querySelector('.ad-tl__years');
  const rows = root.querySelectorAll('.ad-tl__year-in');
  const parts = root.querySelectorAll('[data-reveal]');
  gsap.set(rows, { y: 80, opacity: 0 });
  gsap.set(parts, { y: 24, opacity: 0 });
  ScrollTrigger.create({
    trigger: stage,
    start: 'top 75%',
    once: true,
    onEnter: () => {
      gsap.timeline()
        .to(rows, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out', stagger: 0.12 })
        .to(parts, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1 }, 0.35);
    },
  });

  // ---- Small parallax: once the section is centred on screen (where it matches Figma) the year
  // column drifts up 32px as it scrolls away. Only up: moving down would clip 1984 at the bottom.
  gsap.fromTo(yearsWrap, { y: 0 }, {
    y: '-2em', ease: 'none', immediateRender: false,
    scrollTrigger: { trigger: root, start: 'center center', end: 'bottom top', scrub: true },
  });
}
