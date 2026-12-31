// Behind the Curtain: the two words start behind the video and part to its sides, like the curtain in the title. Once.
// Below 992px the words sit above the video, so the title only fades in.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  const wide = matchMedia('(min-width: 992px)').matches;
  const words = wide ? [...root.querySelectorAll('[data-word]')] : [root.querySelector('h2')];
  const link = root.querySelector('.ad-vfeature__link');
  const caption = root.querySelector('[data-item]');
  gsap.set(link, { opacity: 0, y: 24 });
  gsap.set(caption, { opacity: 0 });
  gsap.set(words, wide ? { opacity: 0, xPercent: (i) => (i ? -60 : 60) } : { opacity: 0, y: 24 });
  ScrollTrigger.create({
    trigger: link, start: 'top 75%', once: true,
    onEnter: () => gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to(link, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform,opacity' }, 0)
      .to(words, { opacity: 1, xPercent: 0, y: 0, duration: 1.2, clearProps: 'transform,opacity' }, wide ? 0.3 : 0)
      .to(caption, { opacity: 1, duration: 0.6 }, 0.8),
  });
}
