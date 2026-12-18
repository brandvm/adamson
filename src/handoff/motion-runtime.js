/* Adamson motion runtime (handoff version).
 *
 * Load order on every page, in the footer:
 *   1. GSAP + ScrollTrigger + Lenis from the CDN (see README for the pinned URLs)
 *   2. each section's motion.js (they register themselves on window.AdamsonMotion)
 *   3. this file
 *
 * It starts Lenis smooth scroll (skipped for reduced motion), keeps ScrollTrigger in step
 * with it, then runs each registered section's init once on its [data-section] element.
 * It is the same logic as src/scripts/motion.ts in the prototype.
 */
(function () {
  function start() {
    // The Elementor editor preview shows every section at rest
    if (document.body.classList.contains('elementor-editor-active')) return;
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) { console.warn('[Adamson] GSAP / ScrollTrigger not loaded'); return; }

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out', duration: 0.6 });

    var lenis = null;
    if (!reduced && window.Lenis) {
      lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    document.documentElement.classList.toggle('ad-reduced', reduced);

    var ctx = { gsap: gsap, ScrollTrigger: ScrollTrigger, lenis: lenis, reduced: reduced };
    var inits = window.AdamsonMotion || {};
    document.querySelectorAll('[data-section]').forEach(function (root) {
      var init = inits[root.getAttribute('data-section')];
      if (init) init(root, ctx);
    });

    if (document.fonts) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
