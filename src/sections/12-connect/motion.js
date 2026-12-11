// Let's connect: the copy rises in once; while the section crosses the screen the photo and its
// hang drift up slower than the page (parallax) and settle from a slight zoom, and the ADAMSON
// wordmark rises up out of the bottom edge, landing as the section's foot reaches the screen's.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  // 1 · Copy: mark, title, line, button
  const parts = root.querySelectorAll('[data-reveal]');
  gsap.set(parts, { opacity: 0, y: 32 });
  ScrollTrigger.create({
    trigger: root,
    start: 'top 70%',
    once: true,
    onEnter: () => gsap.to(parts, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }),
  });

  // 2 · Photo + hang (the masked copy): one tween for both so the hang never slips off the photo
  const media = root.querySelectorAll('.ad-connect__photo');
  gsap.fromTo(media,
    { y: '6em', scale: 1.06 },
    { y: 0, scale: 1, ease: 'none', transformOrigin: '50% 0%',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // 3 · Wordmark rises out of the bottom edge
  gsap.fromTo(root.querySelectorAll('.ad-connect__word'),
    { yPercent: 70, opacity: 0.3 },
    { yPercent: 0, opacity: 1, ease: 'power1.out',
      scrollTrigger: { trigger: root, start: 'top 60%', end: 'bottom bottom', scrub: true } });
}
