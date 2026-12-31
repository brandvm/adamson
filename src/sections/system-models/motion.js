// System models: choosing a model swaps text and picture, sliding slightly in the direction you move on the scale, and
// the gold line grows to its number of inputs (section.css). Arrow keys work too. The rest fades in on arrival.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const tabs = [...root.querySelectorAll('.ad-models__tab')];
  const texts = [...root.querySelectorAll('.ad-models__text')];
  const pictures = [...root.querySelectorAll('.ad-models__picture')];
  let now = tabs.length - 1;

  const show = (i) => {
    if (i === now) return;
    root.style.setProperty('--dir', Math.sign(i - now)); // where the old one leaves to…
    [texts, pictures].forEach((list) => {
      list[i].style.setProperty('--dir', -Math.sign(i - now)); // …and the new one comes from
      list[i].style.transition = 'none';
      list[i].getBoundingClientRect(); // apply before the change
      list[i].style.transition = '';
      list.forEach((el, n) => el.classList.toggle('is-on', n === i));
      list.forEach((el, n) => { if (n !== i) el.style.removeProperty('--dir'); });
    });
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
    });
    root.style.setProperty('--inputs', tabs[i].dataset.inputs);
    now = i;
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const n = (to + tabs.length) % tabs.length;
      show(n);
      tabs[n].focus();
    });
  });

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
