// How it works: the four steps play through once, from the first, when the section is half in view. The white line in a
// tab is the time left. A click on a tab, or an arrow key, stops the playing and shows that step; the button pauses.
// What each step shows is CSS (section.css), driven by data-step. Reduced motion: only the tabs.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const SECONDS = 4.5; // per step
  const tabs = [...root.querySelectorAll('.ad-how__tab')];
  const lines = tabs.map((t) => t.querySelector('.ad-how__track i'));
  const panel = root.querySelector('.ad-how__panel');
  const button = root.querySelector('.ad-how__play');
  let line;            // the running tween
  let paused = false;  // by the visitor
  let visible = false;

  const show = (i) => {
    root.dataset.step = i;
    panel.setAttribute('aria-labelledby', tabs[i].id);
    tabs.forEach((t, n) => {
      t.setAttribute('aria-selected', String(n === i));
      t.tabIndex = n === i ? 0 : -1;
    });
  };
  const label = () => {
    const still = paused || !line;
    button.classList.toggle('is-paused', still);
    button.setAttribute('aria-label', still ? 'Play the steps' : 'Pause');
  };
  const stop = () => {
    line?.kill();
    line = null;
    gsap.set(lines, { clearProps: 'transform' });
    label();
  };
  const play = (i) => {
    stop();
    show(i);
    paused = false;
    line = gsap.fromTo(lines[i], { scaleX: 0 }, {
      scaleX: 1, duration: SECONDS, ease: 'none', paused: !visible,
      onComplete: () => (i < tabs.length - 1 ? play(i + 1) : stop()),
    });
    label();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { stop(); show(i); });
    tab.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const n = (to + tabs.length) % tabs.length;
      stop();
      show(n);
      tabs[n].focus();
    });
  });
  if (reduced) return;

  button.hidden = false;
  button.addEventListener('click', () => {
    if (!line) { play(0); return; }
    paused = !paused;
    line.paused(paused);
    label();
  });

  root.dataset.step = -1; // nothing drawn until the section is seen
  label();
  ScrollTrigger.create({ trigger: root, start: 'top 50%', once: true, onEnter: () => { visible = true; play(0); } });
  ScrollTrigger.create({
    trigger: root, start: 'top bottom', end: 'bottom top',
    onToggle: (self) => { visible = self.isActive; if (line && !paused) line.paused(!visible); },
  });
}
