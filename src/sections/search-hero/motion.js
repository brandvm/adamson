// Search heroes: no animation, only what the field does.
//   ⌘K / Ctrl K puts the cursor in the field · Support searches the whole site, in the navbar's own search
//   · a popular search fills the field. The Videos and Downloads lists below will filter on the same field.
export default function init(root) {
  const form = root.querySelector('form');
  const input = form.querySelector('input');

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); input.select(); }
  });
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) form.querySelector('kbd').textContent = 'Ctrl K';

  root.querySelectorAll('[data-fill]').forEach((b) => b.addEventListener('click', () => {
    input.value = b.textContent.trim();
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!('siteSearch' in form.dataset) || !input.value.trim()) return;
    const header = document.querySelector('.ad-header');
    const phone = matchMedia('(max-width: 991px)').matches;
    const opener = header.querySelector(phone ? '.ad-header__search--phone' : '[data-menu="search"] [data-toggle]');
    opener.click();
    const field = header.querySelector(`${phone ? '.ad-phone' : '[data-menu="search"]'} .ad-search__input`);
    field.value = input.value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
