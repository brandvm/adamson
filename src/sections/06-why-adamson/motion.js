// Why Adamson: the header rises in, then the four stat cards rise in one after another; as each
// card arrives its number counts up from 0 and its photo settles from a slight zoom. While the
// cards are on screen the photos drift a little against the scroll (parallax).
// Hover states are CSS (section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return; // the markup already shows the final numbers

  const cards = [...root.querySelectorAll('[data-card]')];
  const ease = 'power3.out';

  // ---- Header ----
  const head = root.querySelectorAll('.ad-why__head [data-reveal]');
  gsap.set(head, { opacity: 0, y: 32 });
  ScrollTrigger.create({
    trigger: root.querySelector('.ad-why__head'), start: 'top 85%', once: true,
    onEnter: () => gsap.to(head, { opacity: 1, y: 0, duration: 1, ease, stagger: 0.08 }),
  });

  // ---- Counters ----
  // When a count starts, its box is fixed at the final value's width (in em, so it follows the
  // scaling; measured then, once the web font has loaded) and right-aligned, so the "+ Years" etc.
  // beside it stays put while the digits run. Until then the final number shows (card hidden).
  const counts = cards.map((card) => {
    const el = card.querySelector('[data-count]');
    return el && { el, to: Number(el.dataset.count) }; // "since 1984" isn't counted
  });
  const runCount = ({ el, to }, delay) => {
    const fs = parseFloat(getComputedStyle(el).fontSize);
    el.style.width = `${(el.getBoundingClientRect().width / fs).toFixed(4)}em`;
    el.textContent = '0';
    const o = { v: 0 };
    gsap.to(o, {
      v: to, duration: 1.8, delay, ease: 'power2.out',
      onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US'); },
    });
  };

  // ---- Cards: rise in (batched, so the ones entering together stagger), count, photo settles ----
  gsap.set(cards, { opacity: 0, y: 48 });
  cards.forEach((card) => {
    const media = card.querySelector('.ad-why__media');
    if (media) gsap.set(media, { scale: 1.12 });
  });
  ScrollTrigger.batch(cards, {
    start: 'top 88%', once: true,
    onEnter: (batch) => batch.forEach((card, i) => {
      const delay = i * 0.12;
      gsap.to(card, { opacity: 1, y: 0, duration: 1.1, ease, delay });
      const media = card.querySelector('.ad-why__media');
      if (media) gsap.to(media, { scale: 1, duration: 1.8, ease: 'power2.out', delay });
      const count = counts[cards.indexOf(card)];
      if (count) runCount(count, delay + 0.15);
    }),
  });

  // ---- Parallax: the photo wrapper is 12% taller than its card; it drifts ±5% through the view ----
  cards.forEach((card) => {
    const media = card.querySelector('.ad-why__media');
    if (!media) return;
    gsap.fromTo(media, { yPercent: -5 }, {
      yPercent: 5, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}
