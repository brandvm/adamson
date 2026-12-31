// Reason cards: heading and cards fade in, rising 24px, one after another; a card's number counts up from 0 as it
// arrives (Careers; same as "Why Adamson" on the homepage). Once. The photos stand still.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return; // the markup already shows the final numbers

  // The digits' box is held at the final width, so the "+" beside it stays put
  const count = (el, delay) => {
    const to = Number(el.dataset.count);
    el.style.width = `${(el.getBoundingClientRect().width / parseFloat(getComputedStyle(el).fontSize)).toFixed(4)}em`;
    el.textContent = '0';
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.8, delay, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US'); } });
  };

  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => {
      gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' });
      els.forEach((el, i) => { const n = el.querySelector('[data-count]'); if (n) count(n, i * 0.1 + 0.15); });
    },
  });
}
