// Global support: one reveal as the section scrolls in (heading rises, the ring draws, the dotted
// map spreads out from its centre, then the pins drop in and their labels slide out), and a gold
// spotlight on the dots that follows the pointer. The pin pulses and the breathing glow round
// each pin are CSS animations (section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const map = root.querySelector('.ad-global__map');
  const dots = root.querySelector('.ad-global__dots');

  // ---- Spotlight: --mx / --my in px of the dots box, eased so the light trails the pointer ----
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  if (fine.matches) {
    const pos = { x: 0, y: 0 };
    const apply = () => { dots.style.setProperty('--mx', `${pos.x}px`); dots.style.setProperty('--my', `${pos.y}px`); };
    const toX = reduced ? null : gsap.quickTo(pos, 'x', { duration: 0.6, ease: 'power3.out', onUpdate: apply });
    const toY = reduced ? null : gsap.quickTo(pos, 'y', { duration: 0.6, ease: 'power3.out', onUpdate: apply });
    let entered = false;
    map.addEventListener('pointermove', (e) => {
      const r = dots.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (reduced) { pos.x = x; pos.y = y; apply(); }
      else if (!entered) { toX(x, x); toY(y, y); } // jump there on entering, then trail
      else { toX(x); toY(y); }
      entered = true;
      map.classList.add('is-pointer');
    });
    map.addEventListener('pointerleave', () => { entered = false; map.classList.remove('is-pointer'); });
  }

  if (reduced) return;

  // ---- Reveal ----
  const head = root.querySelectorAll('[data-reveal]');
  const ring = root.querySelector('.ad-global__ring circle');
  const pins = root.querySelectorAll('.ad-global__pin');
  const labels = [...root.querySelectorAll('.ad-global__label')];
  const desktop = matchMedia('(min-width: 992px)').matches;

  gsap.set(head, { opacity: 0, y: 40 });
  gsap.set(ring, { strokeDashoffset: 1 });
  gsap.set(dots, { '--r': '0%' });
  gsap.set(pins, { opacity: 0, y: -24 });
  labels.forEach((l) => {
    // Labels slide out from their pin: AMER's sits left of its pin, the others right
    const left = l.closest('.ad-global__region--left');
    gsap.set(l, { opacity: 0, x: desktop ? (left ? 16 : -16) : 0, y: desktop ? 0 : 12 });
  });

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  tl.to(head, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0)
    .to(ring, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut' }, 0)
    .to(dots, { '--r': '110%', duration: 2.4, ease: 'power2.out' }, 0.2)
    .to(pins, { opacity: 1, y: 0, duration: 0.9, stagger: 0.18 }, 0.8)
    .to(labels, { opacity: 1, x: 0, y: 0, duration: 0.8, stagger: 0.18 }, 1.1);

  ScrollTrigger.create({ trigger: root, start: 'top 75%', once: true, onEnter: () => tl.play() });
}
