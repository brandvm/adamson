// News: the header (eyebrow, title, All News) rises in, then the three cards rise in one after
// another while each photo settles from a slight zoom. Hover zoom is plain CSS (section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  const head = root.querySelectorAll('[data-reveal]');
  const cards = [...root.querySelectorAll('[data-card]')];
  const zooms = cards.map((c) => c.querySelector('.ad-news__zoom'));

  gsap.set(head, { opacity: 0, y: 40 });
  gsap.set(cards, { opacity: 0, y: 60 });
  gsap.set(zooms, { scale: 1.15 });

  ScrollTrigger.create({
    trigger: root.querySelector('.ad-news__head'),
    start: 'top 85%',
    once: true,
    onEnter: () => gsap.to(head, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }),
  });

  ScrollTrigger.create({
    trigger: root.querySelector('.ad-news__row'),
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to(cards, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12 });
      gsap.to(zooms, { scale: 1, duration: 1.6, ease: 'power3.out', stagger: 0.12 });
    },
  });
}
