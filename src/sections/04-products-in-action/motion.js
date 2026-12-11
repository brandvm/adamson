// Products in action: the section pins and vertical scroll slides the venues sideways, one
// screen per slide. Each slide settles for a moment (the first and last 12% of its stretch hold
// still), each photo stays fixed on screen while its frame wipes across it, the title strip and the gold progress line follow,
// and the arrows scroll the page to the previous / next venue.
export default function init(root, { lenis, reduced }) {
  const $ = (s) => root.querySelector(s);
  const track = $('.ad-pia__track'), current = $('.ad-pia__current');
  const photos = [...root.querySelectorAll('.ad-pia__photo')];
  const titleEls = [...root.querySelectorAll('.ad-pia__title')];
  const bars = [...root.querySelectorAll('.ad-pia__bar')];
  const [prev, next] = root.querySelectorAll('.ad-pia__arrow');
  const n = photos.length, last = n - 1;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const HOLD = 0.12; // share of a slide's stretch held still at each end
  const FIX = 0.82;  // how much of the frame's move each photo cancels: 1 = fully fixed, so 18% parallax

  let shown = -1, pos = 0;
  function draw(p) {
    pos = p;
    track.style.transform = `translate3d(${-p * 100}%, 0, 0)`;
    photos.forEach((ph, k) => {
      const d = p - k;
      // Cancel most of the frame's move: the photo looks like a fixed background with a little
      // parallax drift. Its visible part is always covered, so it needs no extra width
      ph.style.transform = Math.abs(d) < 1.01 ? `translate3d(${(d * FIX * 100).toFixed(3)}%, 0, 0)` : '';
    });
    // Title: fully in within 0.15 of its slide, gone by 0.45; drifts 3em the way the photos go
    titleEls.forEach((t, k) => {
      const d = p - k;
      t.style.opacity = clamp(1 - (Math.abs(d) - 0.15) / 0.3).toFixed(3);
      t.style.transform = `translate3d(${(-d * 3).toFixed(3)}em, 0, 0)`;
    });
    bars.forEach((b, k) => b.style.setProperty('--on', clamp(1 - Math.abs(p - k)).toFixed(3)));
    const i = Math.round(p);
    if (i !== shown) {
      shown = i;
      current.textContent = String(i + 1).padStart(2, '0');
      titleEls.forEach((t, k) => (k === i ? t.removeAttribute('aria-hidden') : t.setAttribute('aria-hidden', 'true')));
      prev.disabled = i === 0;
      next.disabled = i === last;
    }
  }

  // ---- Reduced motion: no pinning; arrows change the venue in place ----
  if (reduced) {
    root.classList.add('is-static');
    draw(0);
    root.addEventListener('click', (e) => {
      const b = e.target.closest('.ad-pia__arrow');
      if (b) draw(clamp(Math.round(pos) + Number(b.dataset.step), 0, last));
    });
    return;
  }

  // Scroll → slide position: linear in scroll, with a hold at each slide
  const settle = (x) => {
    const i = Math.min(Math.floor(x), last - 1), t = clamp((x - i - HOLD) / (1 - 2 * HOLD));
    return i + t * t * (3 - 2 * t);
  };
  const range = () => {
    const r = root.getBoundingClientRect(), vh = root.querySelector('.ad-pia__stage').offsetHeight;
    return { top: r.top + scrollY, len: Math.max(1, root.offsetHeight - vh) };
  };
  function update() {
    const { top, len } = range();
    draw(settle(clamp((scrollY - top) / len) * last));
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('.ad-pia__arrow');
    if (!b) return;
    const i = clamp(Math.round(pos) + Number(b.dataset.step), 0, last);
    const { top, len } = range();
    // Middle of the hold, so it lands still
    const y = top + (len * i) / last;
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else scrollTo({ top: y, behavior: 'smooth' });
  });

  if (lenis) lenis.on('scroll', update);
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}
