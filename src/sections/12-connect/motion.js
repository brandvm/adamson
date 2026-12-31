// Let's connect, at the foot of every page. The ADAMSON wordmark rises out of the bottom edge as the page
// ends; behind it the photo drifts a little slower than the page. The copy fades in once, as one piece.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  // 1 · Copy
  const copy = root.querySelector('[data-copy]');
  gsap.set(copy, { opacity: 0, y: 24 });
  ScrollTrigger.create({
    trigger: root,
    start: 'top 75%',
    once: true,
    onEnter: () => gsap.to(copy, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }),
  });

  // 2 · Photo + hang (the masked copy): one tween for both so the hang never slips off the photo.
  // The distance is what the photo has to spare above the frame, so its top edge never shows.
  gsap.fromTo(root.querySelectorAll('.ad-connect__photo'),
    { y: () => (innerWidth < 992 ? '1.875em' : '3em') },
    { y: 0, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } });

  // 3 · Wordmark
  gsap.fromTo(root.querySelectorAll('.ad-connect__word'),
    { yPercent: 70, opacity: 0.3 },
    { yPercent: 0, opacity: 1, ease: 'power1.out',
      scrollTrigger: { trigger: root, start: 'top 60%', end: 'bottom bottom', scrub: true } });
}
