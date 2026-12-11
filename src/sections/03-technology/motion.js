// Technology: hovering or focusing a card opens it (the last one opened stays open), and the
// heading and cards rise in once as the section scrolls into view.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const cards = [...root.querySelectorAll('.ad-tech__card')];
  const wide = matchMedia('(min-width: 992px)');

  const open = (card) => {
    if (!wide.matches || card.classList.contains('is-open')) return;
    cards.forEach((c) => c.classList.toggle('is-open', c === card));
  };
  cards.forEach((card) => {
    card.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') open(card); });
    card.addEventListener('focusin', () => open(card));
    // Touch: a tap on a closed card opens it instead of following its link
    card.addEventListener('click', (e) => {
      if (!card.classList.contains('is-open') && wide.matches) { e.preventDefault(); open(card); }
    });
  });

  if (reduced) return;
  const parts = root.querySelectorAll('[data-reveal]');
  gsap.set(parts, { opacity: 0, y: 40 });
  ScrollTrigger.batch(parts, {
    start: 'top 85%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }),
  });
}
