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
  // or "words" (five words in quick cuts). Both leave the same way: the black panel
  // slides up and off the screen, uncovering the clip as it starts.
  const LOGO_MS = 1950;        // logo: 1.6s to draw (CSS), then a short hold
  const BEAT = 150;            // words: ms each word shows (the tempo of elunify.com, the client's reference)
  const ROUNDS = 2;            // words: times through the five at least; it goes on while the clip loads
  const HOLD = 450;            // words: ms the very last one shows
  const SLIDE = { duration: 900, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'both' };

  // Straight cuts from word to word, round and round until the clip is ready, always ending on the last
  async function words(ready) {
    await Promise.race([document.fonts.load('400 1em Outfit', 'PRECISION').catch(() => {}), sleep(4000)]);
    const all = [...pre.querySelectorAll('.ad-hero__word')], n = all.length;
    let loaded = false, at = -1;
    ready.then(() => { loaded = true; });
    const start = performance.now();
    await new Promise((done) => {
      const frame = (now) => {
        const k = Math.max(0, Math.floor((now - start) / BEAT));   // counted on the clock, so the tempo holds
        if (k !== at) { at = k; all.forEach((w, i) => w.classList.toggle('is-on', i === k % n)); }
        if (unlocked || (loaded && k % n === n - 1 && k >= ROUNDS * n - 1)) done();
        else requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
    await sleep(HOLD);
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

    // At most 12s for the clip: the words keep going meanwhile, the logo holds
    const loaded = () => Promise.race([ready, sleep(12000).then(() => false)]);
    let ok;
    if (root.dataset.preloader === 'words') { const l = loaded(); await words(l); ok = await l; }
    else { await sleep(LOGO_MS); ok = await loaded(); }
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
