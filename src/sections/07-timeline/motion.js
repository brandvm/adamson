// Timeline: the section pins and the scroll steps through the milestones; after the last one the page
// moves on. The arrows (or a horizontal swipe, or ← → while focus is in the section) step too, and
// go round. Stepping sets each year's row (data-depth + --d), and CSS slides the column and
// cross-fades the colours; the text swaps and the counter rolls. On first view the parts rise in.
export default function init(root, { gsap, ScrollTrigger, lenis, reduced }) {
  const years = [...root.querySelectorAll('.ad-tl__year')];
  const texts = [...root.querySelectorAll('.ad-tl__text')];
  const [prev, next] = root.querySelectorAll('.ad-tl__arrow');
  const current = root.querySelector('.ad-tl__current');
  const stage = root.querySelector('.ad-tl__stage'), pin = root.querySelector('.ad-tl__pin');
  const total = texts.length;
  const places = years.length;
  let at = 0;      // the place in the column, without limit either way: it goes round
  let index = 0;   // the milestone there
  const wrap = (x, n) => ((x % n) + n) % n;
  // A year's place, counted up from the current one, and its row from the bottom: the current one is
  // in the middle, the next above, the last below; the others wait unseen above and below
  const depths = { 0: ['now', 1], 1: ['next', 2], [places - 1]: ['past', 0], [places - 2]: ['gone', -1] };

  let roll = null;
  const render = (dir) => {
    stage.dataset.index = String(index);
    years.forEach((y, k) => {
      const [depth, row] = depths[wrap(k - at, places)] ?? ['off', 3];
      y.dataset.depth = depth;
      y.style.setProperty('--d', String(row));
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
      roll?.kill();
      roll = gsap.timeline()
        .to(current, { yPercent: -40 * dir, opacity: 0, duration: 0.2, ease: 'power2.in' })
        .call(() => { current.textContent = label; })
        .fromTo(current, { yPercent: 40 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
    }
  };

  // One row at a time: if the scroll has run on further, the next row follows shortly after
  const BEAT = 0.35;   // s
  let goal = 0, busy = false;
  const move = () => {
    if (busy || at === goal) return;
    const dir = Math.sign(goal - at);
    at += dir;
    index = wrap(at, total);
    render(dir);
    if (at === goal) return;
    busy = true;
    setTimeout(() => { busy = false; move(); }, reduced ? 0 : BEAT * 1000);
  };

  // ---- Scroll: each milestone has an equal stretch of it while the section is pinned ----
  let held = false;   // a step by hand is gliding to its place: the scroll doesn't choose meanwhile
  const sizes = () => { const length = root.offsetHeight - pin.offsetHeight; return { length, each: length / total, s: -root.getBoundingClientRect().top }; };
  const update = () => {
    const { length, each, s } = sizes();
    if (held || length < 10) return;
    const raw = s / each, now = wrap(goal, total);
    // A little slack at the borders, so a tiny scroll back doesn't flip it
    if (raw > now - 0.05 && raw < now + 1.05) return;
    goal += Math.min(total - 1, Math.max(0, Math.floor(raw))) - now;
    move();
  };
  if (lenis) lenis.on('scroll', update);
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);

  // ---- By hand: the page's scroll goes along to that milestone's stretch, unseen while pinned ----
  const release = () => { held = false; };
  ['wheel', 'touchstart'].forEach((e) => addEventListener(e, release, { passive: true }));
  const step = (dir) => {
    goal += dir;
    move();
    const { length, each, s } = sizes();
    if (length < 10) return;
    const y = scrollY - s + (wrap(goal, total) + 0.5) * each, pinned = s >= 0 && s <= length;
    held = true;
    if (lenis) lenis.scrollTo(y, pinned ? { immediate: true, force: true } : { duration: 1.2, onComplete: release });
    else scrollTo({ top: y, behavior: 'instant' });
    if (pinned || !lenis) requestAnimationFrame(() => requestAnimationFrame(release));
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
  update();
  if (reduced) return;

  // ---- Reveal on first view: years rise from the bottom one after another, then label, text, controls
  const rows = root.querySelectorAll('.ad-tl__year-in');
  const parts = root.querySelectorAll('[data-reveal]');
  gsap.set(rows, { y: 80, opacity: 0 });
  gsap.set(parts, { y: 24, opacity: 0 });
  ScrollTrigger.create({
    trigger: root,
    start: 'top 60%',
    once: true,
    onEnter: () => {
      gsap.timeline()
        .to(rows, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out', stagger: 0.12 })
        .to(parts, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1 }, 0.35);
    },
  });
}
