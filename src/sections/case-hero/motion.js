// Case study hero: the photo leans back like a stage seen from the front row, and stands up straight as you scroll to it
// (Figma's two hero states). It follows the scroll, both ways. Inside its frame the picture drifts a little: the parallax
// every hero with a photo has. The text doesn't move.
export default function init(root, { gsap, reduced }) {
  if (reduced) return; // straight, as in the CSS
  const photo = root.querySelector('[data-photo]');
  const stage = photo.parentElement;
  gsap.fromTo(photo, { '--lean': 1 }, {
    '--lean': 0, ease: 'none',
    scrollTrigger: { trigger: stage, start: 'clamp(top bottom)', end: 'top 22%', scrub: true, invalidateOnRefresh: true },
  });
  gsap.fromTo(photo.querySelector('img'), { yPercent: -7.4 }, {
    yPercent: 0, ease: 'none',
    scrollTrigger: { trigger: stage, start: 'clamp(top bottom)', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
  });
}
