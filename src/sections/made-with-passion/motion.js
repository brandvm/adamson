// Manufactured with passion: the words fade in, rising 24px. Then, on desktop, the section holds for one screen of scroll
// and the round photo between the words opens to the full screen behind them, tied to the scroll.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  if (reduced) return;
  const items = root.querySelectorAll('[data-item]');
  gsap.from(items, { opacity: 0, y: 24, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity', scrollTrigger: { trigger: root, start: 'top 50%', once: true } });

  gsap.matchMedia().add('(min-width: 992px)', () => {
    const stage = root.querySelector('.ad-passion__stage');
    const photo = root.querySelector('[data-photo]');
    const img = photo.querySelector('img');
    const title = root.querySelector('h2');
    const size = () => parseFloat(getComputedStyle(title).fontSize) * (20.0625 / 6); // the circle, from section.css
    root.classList.add('is-open');
    // The photo is as large as the stage; a round window onto it opens while the photo grows from the window's height to its own
    const window0 = () => `inset(${(stage.offsetHeight - size()) / 2}px ${(stage.offsetWidth - size()) / 2}px round ${size() / 2}px)`;
    gsap.timeline({ defaults: { ease: 'none', duration: 0.8 }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } })
      .fromTo(photo, { clipPath: window0 }, { clipPath: 'inset(0px 0px round 0px)' }, 0)
      .fromTo(img, { scale: () => size() / stage.offsetHeight }, { scale: 1 }, 0)
      .fromTo(root.querySelector('[data-shade]'), { opacity: 0 }, { opacity: 1 }, 0)
      .to({}, { duration: 0.2 }); // the full photo holds a moment
    ScrollTrigger.refresh(); // the sections below have moved
    return () => root.classList.remove('is-open');
  });
}
