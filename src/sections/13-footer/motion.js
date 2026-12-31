// Footer: the logo's "volume up" intro, once per visit (CSS keyframes, started by .is-played), the
// phone accordion, the language list and the newsletter's sent state. Everything else stands still:
// the footer is on every page, and people come here to find a link.
export default function init(root, { ScrollTrigger, reduced }) {
  // ---- Logo intro ----
  const logo = root.querySelector('.ad-footer__logo-svg');
  const KEY = 'ad-footer-logo';
  let seen = false;
  try { seen = !!sessionStorage.getItem(KEY); } catch { /* storage blocked: play it */ }
  if (!reduced && !seen) {
    logo.classList.add('is-waiting');
    ScrollTrigger.create({
      trigger: logo,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        logo.classList.replace('is-waiting', 'is-played');
        try { sessionStorage.setItem(KEY, '1'); } catch { /* fine */ }
      },
    });
  }

  // ---- Phone accordion ---- (each list opens on its own, so nothing above your finger moves)
  root.classList.add('is-ready');
  root.querySelectorAll('[data-col]').forEach((col) => {
    const toggle = col.querySelector('.ad-footer__toggle');
    toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(col.classList.toggle('is-open'))));
  });

  // ---- Language list ----
  const lang = root.querySelector('[data-lang]');
  const button = lang.querySelector('button');
  const setLang = (on) => { lang.classList.toggle('is-open', on); button.setAttribute('aria-expanded', String(on)); };
  button.addEventListener('click', () => setLang(!lang.classList.contains('is-open')));
  lang.addEventListener('focusout', (e) => { if (e.relatedTarget && !lang.contains(e.relatedTarget)) setLang(false); });
  lang.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lang.classList.contains('is-open')) { setLang(false); button.focus(); } });
  document.addEventListener('pointerdown', (e) => { if (!lang.contains(e.target)) setLang(false); });
  lang.querySelectorAll('a').forEach((a) => a.addEventListener('click', (e) => { if (a.getAttribute('href') === '#') { e.preventDefault(); setLang(false); button.focus(); } }));

  // ---- Newsletter ---- (prototype: shows the sent state, sends nothing)
  const form = root.querySelector('.ad-footer__form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.parentElement.classList.add('is-sent');
    root.querySelector('.ad-footer__thanks').textContent = 'Thank you. You are on the list.';
  });
}
