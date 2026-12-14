// Hero: VGx preloader (logo or words) → intro clip → scroll-driven video. Self-contained (no imports): GSAP,
// ScrollTrigger and Lenis come in as arguments. Sequence and timings: NOTES.md.
export default function init(root, { ScrollTrigger, lenis, reduced }) {
  const html = document.documentElement;
  const $ = (s) => root.querySelector(s);
  const pre = $('.ad-hero__preloader'), over = $('.ad-hero__over');
  const introV = $('.ad-hero__intro'), scrubV = $('.ad-hero__scrub'), poster = $('.ad-hero__poster');
  const headerBar = document.querySelector('.ad-header__bar');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // ── Which size of video ────────────────────────────────────────────────────────────────
  // The smallest file at least as wide as the video is drawn, in device pixels (4K on a
  // retina laptop or a 4K screen, 1440 on a 1080p–1440p desktop, 1080 on most phones).
  const sizes = JSON.parse(root.dataset.sizes).sort((a, b) => a.width - b.width);
  const drawn = poster.getBoundingClientRect().width || innerWidth;
  const need = drawn * Math.min(devicePixelRatio || 1, 3) * 0.9;
  const size = sizes.find((s) => s.width >= need) || sizes.at(-1);
  const url = (f) => root.dataset.videoBase + f;
  root.dataset.size = size.height;   // shown in the DOM for reviewers

  // ── Preloader ──────────────────────────────────────────────────────────────────────────
  // Two versions, set by data-preloader on the section: "logo" (the Adamson logo draws itself)
  // or "words" (three words, one after the other). Both leave the same way: the black panel
  // slides up and off the screen, uncovering the clip as it starts.
  const LOGO_MS = 1950;        // logo: 1.6s to draw (CSS), then a short hold
  const BEATS = [620, 640, 900];   // words: ms from each word's start to the next (the last: to the slide)
  const FALL = 170;                // words: ms a word takes to come down; it lands at the end of it
  const SLIDE = { duration: 900, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'both' };

  // One hit: the word comes down from far too large, faster and faster, and stops dead. The landing
  // squashes it, shakes the screen, throws light and sends two gold copies of it outwards, like sound
  // leaving a speaker. Then it keeps creeping closer until the next one knocks it away.
  // force: 1 is a normal hit, higher shakes and flashes more.
  function hit(box, old, force) {
    const [far, near, word] = box.children, echoes = [near, far];
    const run = (el, frames, o) => el.animate(frames, { fill: 'both', ...o });
    box.style.visibility = 'visible';
    run(word, { transform: [`scale(${2.4 + force})`, 'scale(1)'], opacity: [0, 1], filter: ['blur(14px)', 'blur(0)'] }, { duration: FALL, easing: 'cubic-bezier(0.7, 0, 1, 0.7)' });
    if (old) {
      run(old, { transform: ['scale(1)', 'scale(0.7)'], opacity: [1, 0] }, { duration: FALL, easing: 'ease-in' }).finished.then(() => { old.style.visibility = 'hidden'; }, () => {});
    }
    // From the landing on
    word.animate([
      { transform: 'scale(1)', easing: 'ease-out' },
      { transform: `scale(${1 + 0.02 * force}, ${1 - 0.09 * force})`, offset: 0.07, easing: 'ease-out' },
      { transform: `scale(${1 - 0.012 * force}, ${1 + 0.035 * force})`, offset: 0.2, easing: 'ease-in-out' },
      { transform: 'scale(1)', offset: 0.36, easing: 'linear' },
      { transform: 'scale(1.03)' },
    ], { duration: 760, delay: FALL, fill: 'forwards' });
    echoes.forEach((e, i) => run(e, { transform: ['scale(1)', `scale(${1.3 + 0.35 * i + 0.15 * force})`], opacity: [0.6 - 0.25 * i, 0] }, { duration: 520 + 120 * i, delay: FALL + 50 * i, easing: 'cubic-bezier(0.1, 0.7, 0.3, 1)', fill: 'forwards' }));
    run(pre.querySelector('.ad-hero__flash'), { opacity: [Math.min(1, 0.6 * force), 0], transform: ['scale(0.7)', 'scale(1.15)'] }, { duration: 420, delay: FALL, easing: 'cubic-bezier(0.2, 0.6, 0.3, 1)', fill: 'none' });
    // The shake: a few quick knocks that die away
    const px = Math.min(innerWidth, innerHeight) * 0.022 * force;
    const knocks = [[0, 0], [-0.5, 1], [0.6, -0.7], [-0.45, 0.45], [0.3, -0.3], [-0.12, 0.15], [0, 0]];
    pre.querySelector('.ad-hero__words').animate({ transform: knocks.map(([x, y]) => `translate(${(x * px).toFixed(1)}px, ${(y * px).toFixed(1)}px) rotate(${(x * 0.5 * force).toFixed(2)}deg)`) }, { duration: 330, delay: FALL, easing: 'linear' });
  }
  async function words() {
    await Promise.race([document.fonts.load('700 1em Outfit', 'PRECISION').catch(() => {}), sleep(4000)]);
    const all = [...pre.querySelectorAll('.ad-hero__hit')], force = [1, 1.7, 1.25];
    for (const [i, w] of all.entries()) {
      if (unlocked) return;
      hit(w, all[i - 1], force[i]);
      await sleep(BEATS[i]);
    }
  }

  // ── Hero over the end of the clip ──────────────────────────────────────────────────────
  // Each part starts data-ms before the clip ends and finishes with it, on the clip's clock.
  const SETTLE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
  const FRAMES = {
    fade: { opacity: [0, 1] },
    word: { opacity: [0, 1], scale: ['1.06', '1'] },
    down: { opacity: [0, 1], transform: ['translateY(-1.5em)', 'none'] },
    up: { opacity: [0, 1], transform: ['translateY(1.5em)', 'none'] },
    line: { opacity: [1, 1], transform: ['translateY(115%)', 'none'] },
  };
  let parts = [];
  function heroIn() {
    const end = introV.duration * 1000;
    const items = [...over.querySelectorAll('[data-in]')].map((e) => [e, e.dataset.in, Number(e.dataset.ms)]);
    if (headerBar) items.push([headerBar, 'down', 1500]);
    parts = items.map(([e, kind, ms]) => {
      const a = e.animate(FRAMES[kind], { duration: ms, delay: end - ms, easing: SETTLE, fill: 'both' });
      a.pause();
      return a;
    });
    // The panel slides up over the start of the clip, on the same clock, so they can't drift apart
    const slide = pre.animate({ transform: ['translateY(0)', 'translateY(-100%)'] }, SLIDE);
    slide.pause();
    parts.push(slide);
    // The wordmark's cut-out follows the driver as it settles
    const cover = $('.ad-hero__cover'), cutMs = Number(cover.dataset.cutsMs);
    if (getComputedStyle(cover).clipPath !== 'none') {
      const follow = cover.animate({ clipPath: JSON.parse(cover.dataset.cuts) }, { duration: cutMs, delay: end - cutMs, fill: 'both' });
      follow.pause();
      parts.push(follow);
    }
    const now = () => introV.currentTime * 1000;
    introV.addEventListener('playing', () => parts.forEach((p) => { p.currentTime = now(); p.play(); }));
    const hold = () => parts.forEach((p) => { p.pause(); p.currentTime = now(); });
    introV.addEventListener('waiting', hold);
    introV.addEventListener('pause', hold);
    introV.addEventListener('seeked', () => { if (introV.paused) hold(); });
    introV.addEventListener('timeupdate', () => parts.forEach((p) => { if (Math.abs(Number(p.currentTime) - now()) > 50) p.currentTime = now(); }));
    introV.addEventListener('ended', () => parts.forEach((p) => p.finish()), { once: true });
  }

  // ── Scroll → video ─────────────────────────────────────────────────────────────────────
  // The whole scrub file is downloaded first so every seek is instant; if it isn't in by the
  // time the page unlocks, the browser streams it instead.
  const abort = new AbortController();
  const scrubBlob = reduced ? null : fetch(url(size.scrub), { signal: abort.signal }).then((r) => (r.ok ? r.blob() : null)).catch(() => null);
  let target = 0, shown = 0, raf = 0, last = 0, unlocked = false, progress = 0, scrolled = 0;

  const tick = (now) => {
    raf = 0;
    const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
    shown += (target - shown) * (1 - Math.exp(-dt * 14));
    if (Math.abs(target - shown) < 0.008) shown = target;
    if (!scrubV.seeking && Math.abs(scrubV.currentTime - shown) > 0.012) scrubV.currentTime = shown;
    if (shown !== target || scrubV.seeking || Math.abs(scrubV.currentTime - shown) > 0.012) raf = requestAnimationFrame(tick);
  };
  const update = () => {
    const out = reduced ? 0 : Math.min(1, Math.max(0, scrolled / (innerHeight * 0.55)));
    root.style.setProperty('--out', out.toFixed(3));
    over.classList.toggle('is-gone', out === 1);
    if (!unlocked || !scrubV.duration) return;
    target = progress * Math.max(0, scrubV.duration - 0.017);   // the middle of the last frame
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };

  ScrollTrigger.create({
    trigger: root, start: 'top top', end: 'bottom bottom',
    onUpdate(self) { progress = self.progress; scrolled = self.scroll() - self.start; update(); },
  });

  let started = false;
  async function startScrub() {
    if (!scrubBlob || started) return;
    started = true;
    const blob = await Promise.race([scrubBlob, sleep(1500)]);
    if (blob) scrubV.src = URL.createObjectURL(blob);
    else { abort.abort(); scrubV.src = url(size.scrub); }
    scrubV.addEventListener('loadeddata', () => { scrubV.classList.add('is-ready'); update(); }, { once: true });
    scrubV.load();
    // iOS only allows seeking once the video has been played
    const prime = () => scrubV.play().then(() => { scrubV.pause(); update(); }).catch(() => {});
    if (navigator.maxTouchPoints) { prime(); addEventListener('touchstart', prime, { once: true, passive: true }); }
  }

  // ── Buttons ────────────────────────────────────────────────────────────────────────────
  // Products and Technology glide to their sections on the page (plain #links without this script)
  $('.ad-hero__buttons').addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    const section = link && link.hash.length > 1 && document.getElementById(link.hash.slice(1));
    if (!section || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(section, { duration: 1.8, offset: 2 }); else section.scrollIntoView();
    // Keyboard and screen reader users carry on from there
    section.tabIndex = -1;
    section.style.outline = 'none';
    section.focus({ preventScroll: true });
  });

  // ── Sequence ───────────────────────────────────────────────────────────────────────────
  const block = (e) => e.preventDefault();
  const onKey = (e) => { if (e.key === 'Escape') skip(); };
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    removeEventListener('touchmove', block);
    removeEventListener('keydown', onKey);
    html.classList.replace('ad-intro-play', 'ad-intro-skip');
    over.inert = false;
    parts.forEach((p) => p.cancel());
    introV.pause();
    pre.remove();
    scrollTo(0, 0);
    if (lenis) { lenis.scrollTo(0, { immediate: true }); lenis.start(); }
    ScrollTrigger.refresh();
    update();
  }
  function skip() {
    unlock();
    startScrub();
    over.animate({ opacity: [0, 1] }, { duration: 500, easing: 'ease-out' });
    headerBar?.animate({ opacity: [0, 1] }, { duration: 500, easing: 'ease-out' });
  }

  async function intro() {
    lenis?.stop();
    addEventListener('touchmove', block, { passive: false });
    addEventListener('keydown', onKey);
    over.inert = true;
    scrollTo(0, 0);
    // Last resort: never leave the page locked
    setTimeout(() => { if (!unlocked && introV.currentTime === 0) skip(); }, 25000);

    const ready = fetch(url(size.intro)).then((r) => r.blob()).then((b) => new Promise((ok) => {
      introV.addEventListener('canplaythrough', () => ok(true), { once: true });
      introV.addEventListener('error', () => ok(false), { once: true });
      introV.src = URL.createObjectURL(b);
      introV.load();
    })).catch(() => false);

    await (root.dataset.preloader === 'words' ? words() : sleep(LOGO_MS));
    // The panel holds here while the clip finishes loading
    const ok = await Promise.race([ready, sleep(12000).then(() => false)]);
    if (unlocked) return;
    if (!ok) return skip();

    heroIn();
    try { await introV.play(); } catch { return skip(); }
    // Let the slide have the browser to itself before the scroll video starts decoding
    sleep(SLIDE.duration).then(startScrub);
    introV.addEventListener('ended', finish, { once: true });
  }

  // The intro's last frame and the scrub's first are the same picture: keep the intro on
  // screen until the scrub has drawn its own, so the swap can't be seen.
  async function finish() {
    if (unlocked) return;
    if (!scrubV.classList.contains('is-ready')) await Promise.race([new Promise((r) => scrubV.addEventListener('loadeddata', r, { once: true })), sleep(2500)]);
    requestAnimationFrame(() => requestAnimationFrame(unlock));
  }


  if (html.classList.contains('ad-intro-play')) intro();
  else { unlocked = true; pre.remove(); scrollTo(0, 0); startScrub(); }
}
