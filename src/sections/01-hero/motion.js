// Hero: VGx preloader → intro clip → scroll-driven video. Self-contained (no imports): GSAP,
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

  // ── Words ──────────────────────────────────────────────────────────────────────────────
  // Each lands oversized with its letters spread, then snaps to size as they pull together;
  // the one before it fades and shrinks slightly underneath.
  const WORDS = ['Precision', 'Impact', 'Engineered'];
  const LOGO_MS = 1950;        // logo intro before the first word
  const BEAT = 420;            // ms from one word to the next
  const HOLD = 1000;           // ms the last word stays before it splits
  const SPREAD = 0.3;          // extra space between letters at the start, in em
  const FROM = 1.7;            // size at the start
  const LAND = 350;            // ms to land
  const OUT = { ms: 150, scale: 0.94 };
  const SNAP = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const ZIP = { ms: 1500, ease: 'cubic-bezier(0.55, 0.05, 0.3, 1)', line: 260 };

  // Letters get their own boxes, which drops kerning: measure it first and put it back
  function letters(host, text) {
    host.textContent = text;
    const node = host.firstChild, fs = parseFloat(getComputedStyle(host).fontSize), r = document.createRange();
    const left = (i) => { r.setStart(node, i); r.setEnd(node, i + 1); return r.getBoundingClientRect().left; };
    const want = [...text].map((_, i) => left(i) - left(0));
    host.replaceChildren(...[...text].map((c) => {
      const o = document.createElement('span');
      o.className = 'ad-hero__l'; o.textContent = c; return o;
    }));
    const els = [...host.children];
    let fix = 0;
    els.map((e) => e.getBoundingClientRect().left).map((x, i, all) => x - all[0] - want[i]).forEach((d, i) => {
      if (Math.abs(d - fix) > 0.2) { els[i].style.marginLeft = `${((fix - d) / fs).toFixed(4)}em`; fix = d; }
    });
    return els;
  }

  function showWord(text) {
    const stage = $('.ad-hero__words');
    for (const old of stage.querySelectorAll('.ad-hero__word')) {
      old.animate({ opacity: [1, 0], scale: [1, OUT.scale] }, { duration: OUT.ms, easing: 'ease-out', fill: 'forwards' }).finished.then(() => old.remove(), () => {});
    }
    const el = document.createElement('div');
    el.className = 'ad-hero__word';
    stage.append(el);
    const l = letters(el, text), mid = (l.length - 1) / 2;
    l.forEach((e, i) => e.animate({ translate: [`${((i - mid) * SPREAD).toFixed(4)}em 0`, '0 0'] }, { duration: LAND, easing: SNAP }));
    el.animate({ scale: [FROM, 1] }, { duration: LAND, easing: SNAP });
    el.animate({ opacity: [0, 1] }, { duration: 70 });
    return el;
  }

  // ── Zipper ─────────────────────────────────────────────────────────────────────────────
  // The shape never changes, it only travels: everything here is a transform or an opacity.
  function zipper() {
    const zip = $('.ad-hero__zip'), w = innerWidth, h = innerHeight, mid = h / 2;
    const reach = Math.max(w * 0.38, mid * 0.5);
    const at = reach, full = reach + w + 8, start = -reach - 4;
    const k = 0.5523, H = mid * 1.15;
    const upper = `C ${at - k * reach} ${mid} ${at - reach} ${mid - H + k * H} ${at - reach} ${mid - H}`;
    const lower = `C ${at - k * reach} ${mid} ${at - reach} ${mid + H - k * H} ${at - reach} ${mid + H}`;
    zip.style.width = `${full}px`;
    $('.ad-hero__zip-cover').style.clipPath = `path('M ${at} ${mid} ${upper} L ${full} ${mid - H} L ${full} ${mid + H} L ${at - reach} ${mid + H} C ${at - reach} ${mid + H - k * H} ${at - k * reach} ${mid} ${at} ${mid} Z')`;
    zip.querySelectorAll('.ad-hero__zip-rim path').forEach((p) => p.setAttribute('d', `M ${at} ${mid} ${upper} M ${at} ${mid} ${lower}`));
    const grad = root.querySelector('#ad-hero-zip-rim');
    grad.setAttribute('x1', String(at - reach)); grad.setAttribute('x2', String(at));
    const glow = $('.ad-hero__zip-glow'), line = $('.ad-hero__zip-line'), still = $('.ad-hero__zip-still');
    glow.style.left = `${at}px`; glow.style.width = `${3.2 * Math.hypot(reach, mid)}px`;
    line.style.left = `${at}px`; line.style.width = `${w * 0.5}px`;
    zip.style.transform = `translateX(${start}px)`;
    still.style.transform = `translateX(${-start}px)`;
    letters($('.ad-hero__zip-word'), WORDS.at(-1));
    zip.style.visibility = 'visible';
    pre.classList.add('is-unzipping');
    return {
      line: line.animate({ transform: ['scaleX(0)', 'scaleX(1)'] }, { duration: ZIP.line, easing: SNAP, fill: 'backwards' }).finished.catch(() => {}),
      run() {
        const t = { duration: ZIP.ms, easing: ZIP.ease, fill: 'forwards' };
        zip.animate({ transform: [`translateX(${start}px)`, `translateX(${w + 8}px)`] }, t);
        still.animate({ transform: [`translateX(${-start}px)`, `translateX(${-w - 8}px)`] }, t);
        glow.animate({ opacity: [0, 1, 1, 0], offset: [0, 0.12, 0.6, 1] }, t);
      },
    };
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
    // The wordmark's cut-out steps through the driver's masks, one per step of the last second
    const cover = $('.ad-hero__cover');
    if (getComputedStyle(cover).maskImage !== 'none' || getComputedStyle(cover).webkitMaskImage !== 'none') {
      const { count, startsMs, clipMs } = JSON.parse(cover.dataset.masks);
      const scale = end / clipMs, from = startsMs[0] * scale, span = end - from;
      const frames = startsMs.map((t, k) => {
        const pos = `0 ${((k / (count - 1)) * 100).toFixed(4)}%`;
        return { maskPosition: pos, webkitMaskPosition: pos, offset: (t * scale - from) / span, easing: 'steps(1, end)' };
      });
      frames.push({ ...frames.at(-1), offset: 1 });
      const steps = cover.animate(frames, { duration: span, delay: from, fill: 'both' });
      steps.pause();
      parts.push(steps);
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

  async function startScrub() {
    if (!scrubBlob) return;
    const blob = await Promise.race([scrubBlob, sleep(1500)]);
    if (blob) scrubV.src = URL.createObjectURL(blob);
    else { abort.abort(); scrubV.src = url(size.scrub); }
    scrubV.addEventListener('loadeddata', () => { scrubV.classList.add('is-ready'); update(); }, { once: true });
    scrubV.load();
    // iOS only allows seeking once the video has been played
    const prime = () => scrubV.play().then(() => { scrubV.pause(); update(); }).catch(() => {});
    if (navigator.maxTouchPoints) { prime(); addEventListener('touchstart', prime, { once: true, passive: true }); }
  }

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

    await Promise.all([sleep(LOGO_MS), Promise.race([document.fonts.load('400 1em Outfit', WORDS.join('')).catch(() => {}), sleep(4000)])]);
    if (unlocked) return;
    $('.ad-hero__logo').animate({ opacity: [1, 0] }, { duration: 160, easing: 'ease-out', fill: 'forwards' });
    let el;
    for (const [i, w] of WORDS.entries()) {
      if (unlocked) return;
      el = showWord(w);
      await sleep(i === WORDS.length - 1 ? HOLD : BEAT);
    }
    // The last word holds here while the clip finishes loading
    const ok = await Promise.race([ready, sleep(12000).then(() => false)]);
    if (unlocked) return;
    if (!ok) return skip();

    const open = zipper();
    el.remove();
    await open.line;
    if (unlocked) return;
    heroIn();
    try { await introV.play(); } catch { return skip(); }
    open.run();
    startScrub();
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
