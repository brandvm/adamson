// Header: hide on scroll down, show on scroll up, glass background after 40px, and a light
// version (dark text on white glass) while a [data-theme="light"] section is under the bar.
// Runs with or without Lenis (ScrollTrigger reads the real scroll position).
export default function init(root, { ScrollTrigger }) {
  const lights = [...document.querySelectorAll('[data-theme="light"]')];
  const bar = root.querySelector('.ad-header__bar');
  const theme = () => {
    const y = bar.offsetHeight / 2;
    root.classList.toggle('is-light', lights.some((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; }));
  };
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate(self) {
      const y = self.scroll();
      root.classList.toggle('is-scrolled', y > 40);
      // Keep it visible near the top; otherwise follow scroll direction
      root.classList.toggle('is-hidden', y > 200 && self.direction === 1);
      theme();
    },
  });
  theme();
}
