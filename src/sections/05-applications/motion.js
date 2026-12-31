// Applications.
// 1. Frost: lines up each letter's blurred photo fill (the word's "frost" layer) with the photo,
//    on load and whenever the card resizes. Runs with reduced motion too (it's not motion).
// 2. Reveal, once per card as it scrolls into view: the card rises in, photo and cut-out settle
//    from a slight zoom, the big word drops in letter by letter from above the card's top edge,
//    then the label row fades up.
// 3. Depth: the photo drifts slowly behind the word and cut-out while the card crosses the screen.
// Hover states are CSS (section.css).
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const cards = [...root.querySelectorAll('.ad-apps__card')];

  // ---- 1. Frost ----
  const placeFrost = (card) => {
    const word = card.querySelector('.ad-apps__word');
    card.querySelectorAll('.ad-apps__word-layer--frost .ad-apps__ch').forEach((ch) => {
      // offsetLeft/Top ignore transforms, so the letters' drop-in animation doesn't disturb this
      ch.style.setProperty('--fx', `${word.offsetLeft + ch.offsetLeft}px`);
      ch.style.setProperty('--fy', `${word.offsetTop + ch.offsetTop}px`);
    });
  };
  const ro = new ResizeObserver((entries) => entries.forEach((e) => placeFrost(e.target)));
  cards.forEach((card) => ro.observe(card));
  document.fonts?.ready.then(() => cards.forEach(placeFrost));

  if (reduced) return;

  const wide = matchMedia('(min-width: 992px)');

  cards.forEach((card, i) => {
    // GSAP moves the layer wrappers only: it sets inline `scale: none` on what it animates, and
    // the hover zoom (CSS `scale`) lives on the <img> inside.
    const bgWrap = card.querySelector('.ad-apps__bg');
    const fgWrap = card.querySelector('.ad-apps__fg'); // Install only
    const row = card.querySelector('.ad-apps__row');
    // The same letters of the stacked word layers move together. Only the letters move (never
    // the word's <p>), so the soft-light layers keep blending with the photo.
    const layers = [...card.querySelectorAll('.ad-apps__word-layer')].map((l) => [...l.children]);

    // ---- 2. Reveal ----
    gsap.set(card, { opacity: 0, y: 60 });
    gsap.set(bgWrap, { scale: 1.05 * 1.12 }); // settles to 1.05, the depth zoom (3)
    if (fgWrap) gsap.set(fgWrap, { scale: 1.08, transformOrigin: '50% 100%' });
    layers.forEach((chars) => gsap.set(chars, { yPercent: -105 }));
    gsap.set(row, { opacity: 0, y: 16 });

    const tl = gsap.timeline({
      paused: true,
      delay: wide.matches ? i * 0.15 : 0, // side by side: the second card follows the first
      defaults: { ease: 'power3.out' },
    });
    tl.to(card, { opacity: 1, y: 0, duration: 1.2 }, 0)
      .to(bgWrap, { scale: 1.05, duration: 1.8 }, 0);
    if (fgWrap) tl.to(fgWrap, { scale: 1, duration: 1.6 }, 0.05);
    layers.forEach((chars) => tl.to(chars, { yPercent: 0, duration: 1.1, stagger: 0.05, ease: 'power4.out' }, 0.35));
    tl.to(row, { opacity: 1, y: 0, duration: 0.9 }, 0.6);
    tl.eventCallback('onComplete', () => gsap.set(card, { clearProps: 'opacity,transform' }));

    ScrollTrigger.create({ trigger: card, start: 'top 85%', once: true, onEnter: () => tl.play() });

    // ---- 3. Depth: the photo's wrapper drifts ±2% against the scroll, zoomed 5% so its edges
    // never show ----
    gsap.fromTo(bgWrap, { yPercent: -2 }, {
      yPercent: 2, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}
