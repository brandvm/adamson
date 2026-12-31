// Applications overview: the sentence lights up phrase by phrase as it is scrolled through; the first line is lit from the start.
// It follows the scroll both ways. The fade itself is plain CSS (section.css).
export default function init(root, { ScrollTrigger, reduced }) {
  if (reduced) return;
  const phrases = [...root.querySelectorAll('[data-phrase]')];
  const light = (progress) => phrases.forEach((p, i) => p.classList.toggle('is-dim', i > 1 && progress < (i - 1) / 4));
  light(0);
  ScrollTrigger.create({
    trigger: root.querySelector('h2'), start: 'top 80%', end: 'center 50%',
    onUpdate: (self) => light(self.progress), onRefresh: (self) => light(self.progress),
  });
}
