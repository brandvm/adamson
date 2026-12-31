// Wave shaping: controlled summation, shown once. Each front leaves the arrays as three faint lines, out of step. On the
// way to the seats they fall into step and add up to one bright front, which stops at the audience. The farthest goes first.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });

  const START = 0.06; // size of a front as it leaves
  const APART = 60;   // px between the three lines at the start
  const fronts = [...root.querySelectorAll('[data-front]')].map((el) => {
    const { scale, x, y, order } = el.dataset;
    const uses = [...el.querySelectorAll('use')];
    const glow = el.querySelector('[data-glow]');
    const state = { p: 0 };
    const draw = () => {
      const s = START + (scale - START) * state.p;
      const off = APART * (1 - state.p) ** 1.5;
      uses.forEach((u) => u.setAttribute('transform', `translate(${x} ${+y + off * (u.dataset.line ?? 0)}) scale(${s}) translate(${-x} ${-y})`));
      glow.style.opacity = `calc(var(--strength) * ${state.p ** 3})`; // the light comes with the sum
    };
    gsap.set(el, { opacity: 0 });
    draw();
    return { el, state, draw, order: +order };
  });
  ScrollTrigger.create({
    trigger: root, start: 'top 45%', once: true,
    onEnter: () => fronts.forEach(({ el, state, draw, order }) => {
      gsap.to(el, { opacity: 1, duration: 0.6, delay: order * 0.6, ease: 'none' });
      gsap.to(state, { p: 1, duration: 3.2, delay: order * 0.6, ease: 'power2.out', onUpdate: draw });
    }),
  });
}
