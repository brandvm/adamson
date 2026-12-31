// FletcherMachine Remote: header and picture fade in, rising 24px. Then, one callout after the other: the marker appears
// and pulses twice (CSS), a line runs to the edge of the picture and the text fades in. Once.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });

  const stage = root.querySelector('.ad-remote__stage');
  const all = (name) => stage.querySelectorAll(`.ad-remote__${name}`);
  gsap.set([all('marker'), all('label')], { opacity: 0 });
  gsap.set(all('leader'), { scaleX: 0 });
  ScrollTrigger.create({
    trigger: stage, start: 'top 55%', once: true,
    onEnter: () => {
      stage.classList.add('is-in');
      gsap.timeline()
        .to(all('marker'), { opacity: 1, duration: 0.4, stagger: 0.3 }, 0)
        .to(all('leader'), { scaleX: 1, duration: 0.6, stagger: 0.3 }, 0.25)
        .to(all('label'), { opacity: 1, duration: 0.5, stagger: 0.3 }, 0.55);
    },
  });
}
