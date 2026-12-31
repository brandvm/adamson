// Integrations: a signal runs once from every system to the FletcherMachine when the circuit comes into view, and again
// from one system when the mouse is on it.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const wires = [...root.querySelectorAll('.ad-integrations__lines g')];
  const send = (wire, delay = 0) => {
    const signal = wire.querySelector('.ad-integrations__signal');
    const length = signal.getTotalLength();
    gsap.killTweensOf(signal);
    gsap.set(signal, { strokeDasharray: `22 ${length + 30}`, strokeDashoffset: 22, opacity: 0 });
    gsap.timeline({ delay })
      .to(signal, { strokeDashoffset: -length, duration: 0.6 + length / 500, ease: 'power1.inOut' }, 0)
      .set(signal, { opacity: 1 }, 0.05)
      .set(signal, { opacity: 0 });
  };
  root.querySelectorAll('.ad-integrations__ports li').forEach((port, i) => {
    port.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      wires[i].classList.add('is-on');
      if (!reduced) send(wires[i]);
    });
    port.addEventListener('pointerleave', () => wires[i].classList.remove('is-on'));
  });

  if (reduced) return;
  ScrollTrigger.create({
    trigger: root.querySelector('.ad-integrations__circuit'), start: 'top 60%', once: true,
    onEnter: () => wires.forEach((wire, i) => send(wire, 0.4 + (i % 6) * 0.15)),
  });
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
