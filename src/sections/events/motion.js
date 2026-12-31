// Events: heading, filters and cards fade in, rising 24px, one after another. Once.
// Filtering: the cards fade out, the matching ones fade in, and the list glides to its new height.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const chips = [...root.querySelectorAll('.ad-events__chip')];
  const cards = [...root.querySelectorAll('.ad-events__card')];
  const list = root.querySelector('.ad-events__list');
  const clip = root.querySelector('.ad-events__clip');
  const status = root.querySelector('.ad-events__status');
  let kind = '';

  const show = () => {
    let count = 0;
    cards.forEach((card) => {
      card.hidden = !!kind && card.dataset.kind !== kind;
      if (!card.hidden) count += 1;
    });
    status.textContent = `${count} ${count === 1 ? 'event' : 'events'}`;
  };
  const swap = () => {
    if (reduced) { show(); ScrollTrigger.refresh(); return; }
    gsap.killTweensOf([list, clip]);
    gsap.to(list, { opacity: 0, duration: 0.2, ease: 'none', onComplete: () => {
      const from = clip.offsetHeight;
      show();
      gsap.fromTo(clip, { height: from, overflow: 'clip' }, { height: list.offsetHeight, duration: 0.45, ease: 'power2.inOut', clearProps: 'height,overflow', onComplete: () => ScrollTrigger.refresh() }); // the sections below have moved
      gsap.to(list, { opacity: 1, duration: 0.3, ease: 'none', clearProps: 'opacity' });
    } });
  };
  chips.forEach((chip) => chip.addEventListener('click', () => {
    if (chip.dataset.kind === kind) return;
    kind = chip.dataset.kind;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    swap();
  }));

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
