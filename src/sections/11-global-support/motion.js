// Global support: support goes out from headquarters. The map spreads from Port Perry, once, and each region
// appears as the edge reaches it, so the nearest comes first and Asia Pacific last.
// After that only the ripple round headquarters keeps going.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  // ---- Ripple: waves run out from headquarters through the map's own dots, all the way to Asia Pacific. A dot
  // swells and turns gold as the wave passes. Drawn only while the map is on screen.
  const canvas = root.querySelector('[data-ripple]');
  const ctx = canvas.getContext('2d');
  const W = 1453.8, H = 670.5, HQ = [370.9, 202.4]; // the dots' own coordinates
  const FAR = 1180; // from headquarters to the far corner
  const dotList = canvas.dataset.ripple.split('|').flatMap((row) => {
    const [y, xs] = row.split(':');
    return xs.split(' ').map((x) => [+x, +y, Math.hypot(x - HQ[0], y - HQ[1])]);
  });
  const color = getComputedStyle(canvas).color;
  const SPEED = 210; // Figma px a second: Europe after 2 seconds, Asia Pacific after 4
  const GAP = 3.2; // seconds between waves
  const draw = (fronts, tail = 34) => {
    const width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
    if (canvas.width !== width) { canvas.width = width; canvas.height = Math.round(width * H / W); }
    const k = width / W;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = color;
    dotList.forEach(([x, y, d]) => {
      let a = 0;
      fronts.forEach((f) => { const off = d - f; if (off < 40 && off > -110) a = Math.max(a, Math.exp(-((off / (off > 0 ? 14 : tail)) ** 2))); }); // sharp ahead, soft behind
      a *= (1 - 0.45 * d / FAR) * Math.min(1, Math.max(0, (d - 22) / 20)); // weaker further out, none behind the logo itself
      if (a < 0.02) return;
      ctx.globalAlpha = Math.min(1, a * 1.5) * (1 - y / H); // the map fades out downwards
      ctx.beginPath();
      ctx.arc(x, y, 3.35 + 2.2 * a, 0, 7);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  };
  if (reduced) { // still: three rings of lit dots, as in the design
    const still = () => draw([50, 92, 134], 9);
    still();
    addEventListener('resize', still);
    return;
  }
  let since = null; // when the first wave left
  const tick = (time) => {
    since ??= time;
    const t = time - since;
    const fronts = [];
    for (let n = Math.floor(t / GAP); n >= 0; n--) { const f = (t - n * GAP) * SPEED; if (f > FAR + 110) break; fronts.push(f); }
    draw(fronts);
  };

  const title = root.querySelector('[data-title]');
  const map = root.querySelector('.ad-global__map');
  const dots = root.querySelector('[data-dots]');
  const places = [...root.querySelectorAll('.ad-global__place')];
  const list = matchMedia('(max-width: 991px)').matches;

  const SPREAD = 2.4;
  const ease = gsap.parseEase('sine.inOut');
  // When the edge of the circle passes a place. Positions are in % of the map's width; 79% is the distance
  // from headquarters to the far corner, where the circle is at 100%.
  const reached = (el) => {
    const s = getComputedStyle(el);
    const far = Math.hypot(+s.getPropertyValue('--x') + 2.2 - 26.39, +s.getPropertyValue('--y') + 1.9 - 13.79) / 79;
    let t = 0;
    while (t < 1 && ease(t) * 1.1 < far) t += 0.01;
    return t * SPREAD;
  };

  gsap.set(title, { opacity: 0, y: 24 });
  gsap.set(dots, { '--r': '-12%' });

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  tl.to(dots, { '--r': '110%', duration: SPREAD, ease: 'sine.inOut' }, 0);
  places.forEach((place, i) => {
    const pin = place.querySelector('.ad-global__pin');
    const label = place.querySelector('.ad-global__label');
    const at = reached(place);
    gsap.set(pin, { opacity: 0 });
    gsap.set(label, list ? { opacity: 0 } : { opacity: 0, x: place.classList.contains('ad-global__place--left') ? 12 : -12 });
    tl.to(pin, { opacity: 1, duration: 0.6 }, at);
    tl.to(label, { opacity: 1, x: 0, duration: 0.7, clearProps: 'transform,opacity' }, at + 0.15);
  });

  ScrollTrigger.create({ trigger: title, start: 'top 85%', once: true, onEnter: () => gsap.to(title, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }) });
  ScrollTrigger.create({ trigger: map, start: 'top 65%', once: true, onEnter: () => {
    tl.play();
    ScrollTrigger.create({ trigger: map, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)) });
  } });
}
