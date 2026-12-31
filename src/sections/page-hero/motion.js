// Page hero parallax: the picture scrolls slower than the page, so the panel reads as a window onto it.
// Only the picture layers move (--shift, see section.css); the text and the shade behind it don't.
// Starts when the panel's top reaches the window's top: the space opening above the picture is never on screen,
// so the picture needs no zoom and looks exactly like the design before scrolling.
export default function init(root, { gsap, reduced }) {
  if (reduced) return;
  const panel = root.querySelector('.ad-page-hero__panel');
  const media = root.querySelector('.ad-page-hero__media');
  // On phones a product sits right above the text: a short distance, so it never slides under the words
  const stacked = root.matches('.has-whole, .ad-page-hero--stage, .ad-page-hero--company');
  const distance = () => (stacked && matchMedia('(max-width: 991px)').matches ? 48 : Math.round(panel.offsetHeight * 0.2));

  gsap.fromTo(media, { '--shift': '0px' }, {
    '--shift': () => `${distance()}px`,
    ease: 'none',
    scrollTrigger: { trigger: panel, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
  });
}
