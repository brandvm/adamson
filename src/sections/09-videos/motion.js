// Featured videos: the header and the three cards fade in, rising 24px, once as they scroll into view, and the smoke and light beams drift
// slowly against the scroll. Card hover states are CSS (section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  // ---- Reveals ----
  const head = root.querySelectorAll('.ad-videos__head [data-reveal]');
  const cards = [...root.querySelectorAll('[data-card]')];
  gsap.set(head, { opacity: 0, y: 24 });
  gsap.set(cards, { opacity: 0, y: 24 });

  ScrollTrigger.create({
    trigger: root.querySelector('.ad-videos__head'),
    start: 'top 85%',
    once: true,
    onEnter: () => gsap.to(head, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }),
  });
  ScrollTrigger.batch(cards, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });

  // ---- Parallax: smoke and beams move a little slower than the page ----
  const bg = root.querySelector('.ad-videos__bg');
  const lights = root.querySelector('.ad-videos__lights');
  const scrub = { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true };
  gsap.fromTo(bg, { y: '-3em' }, { y: '3em', ease: 'none', scrollTrigger: scrub });
  gsap.fromTo(lights, { y: '-4em', opacity: 0.6 }, { y: '2em', opacity: 1, ease: 'none', scrollTrigger: { ...scrub, end: 'center center' } });
}
