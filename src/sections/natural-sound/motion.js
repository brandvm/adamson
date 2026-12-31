// Natural Sound: the range input moves the line (--pos). On arrival the hall goes once from blurred to clear, up to the
// middle, which also shows that the line can move. Touching it earlier stops that.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const compare = root.querySelector('.ad-natural__compare');
  const range = root.querySelector('.ad-natural__range');
  const place = (value) => {
    compare.style.setProperty('--pos', value);
    range.setAttribute('aria-valuetext', `${Math.round(value)}% stereo`);
  };
  const move = { value: 50 };
  range.addEventListener('input', () => { gsap.killTweensOf(move); place(+range.value); });
  range.addEventListener('keydown', (e) => { // the arrow keys move 5% instead of 0.1%
    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
    if (!step) return;
    e.preventDefault();
    gsap.killTweensOf(move);
    range.value = +range.value + step;
    place(+range.value);
  });

  if (reduced) return;
  move.value = 100;
  place(100);
  range.value = 100;
  ScrollTrigger.create({
    trigger: compare, start: 'top 55%', once: true,
    onEnter: () => {
      if (+range.value !== 100) return; // already moved by the visitor
      gsap.to(move, { value: 50, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { range.value = move.value; place(move.value); } });
    },
  });
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
