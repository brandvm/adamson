// DSP and Network: text fades in, rising 24px. Then each connector's line draws from its pin to its name, one after
// another, so the eye goes from the plug to what it is. Once.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });

  const drawing = root.querySelector('[data-drawing]');
  const views = [...drawing.querySelectorAll('svg')];
  gsap.set(drawing.querySelectorAll('[data-plug]'), { opacity: 0 });
  gsap.set(drawing.querySelectorAll('[data-line]'), { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(drawing.querySelectorAll('[data-name]'), { opacity: 0 });
  ScrollTrigger.create({
    trigger: drawing, start: 'top 60%', once: true,
    onEnter: () => views.forEach((view) => view.querySelectorAll('[data-plug]').forEach((plug, i) => {
      gsap.timeline({ delay: 0.3 + i * 0.25 })
        .to(plug, { opacity: 1, duration: 0.2, ease: 'none' })
        .to(plug.querySelector('[data-line]'), { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }, 0)
        .to(plug.querySelector('[data-name]'), { opacity: 1, duration: 0.4, ease: 'none' }, 0.6);
    })),
  });
}
