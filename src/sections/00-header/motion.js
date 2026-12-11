// Header: hide on scroll down, show on scroll up, glass background after 40px.
// Runs with or without Lenis (ScrollTrigger reads the real scroll position).
export default function init(root, { ScrollTrigger }) {
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate(self) {
      const y = self.scroll();
      root.classList.toggle('is-scrolled', y > 40);
      // Keep it visible near the top; otherwise follow scroll direction
      root.classList.toggle('is-hidden', y > 200 && self.direction === 1);
    },
  });
}
