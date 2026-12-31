// Application form: intro and card fade in, rising 24px. Once. The rest is what the fields do.
// Nothing is sent anywhere yet: connect the form to the real recipient in WordPress.
export default function init(root, { gsap, ScrollTrigger, reduced }) {
  const form = root.querySelector('form');
  const MAX = 10 * 1024 * 1024;

  const date = root.querySelector('.ad-apply__date');
  const day = date.querySelector('input');
  const now = new Date();
  day.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  day.addEventListener('input', () => date.classList.toggle('is-empty', !day.value));

  // Documents: choose or drop a file. A wrong type or size is refused with the reason in the card.
  root.querySelectorAll('[data-file]').forEach((card) => {
    const input = card.querySelector('input');
    const hint = card.querySelector('.ad-apply__hint');
    const remove = card.querySelector('.ad-apply__remove');
    const show = (error) => {
      const file = input.files[0];
      card.classList.toggle('has-file', !!file);
      card.classList.toggle('is-wrong', !!error);
      remove.hidden = !file;
      const size = file && (file.size < 1048576 ? `${Math.max(1, Math.round(file.size / 1024))} KB` : `${(file.size / 1048576).toFixed(1)} MB`);
      hint.textContent = error || (file ? `${file.name} · ${size}` : card.dataset.hint);
    };
    input.addEventListener('change', () => {
      const file = input.files[0];
      const types = input.accept.split(',');
      let error = '';
      if (file && !types.some((t) => file.name.toLowerCase().endsWith(t))) error = `Please choose a ${types.map((t) => t.slice(1).toUpperCase()).join(', ')} file`;
      else if (file && file.size > MAX) error = 'This file is larger than 10 MB';
      if (error) input.value = '';
      show(error);
    });
    remove.addEventListener('click', () => { input.value = ''; show(); input.focus(); });
    ['dragenter', 'dragover'].forEach((e) => card.addEventListener(e, () => card.classList.add('is-over')));
    ['dragleave', 'drop'].forEach((e) => card.addEventListener(e, () => card.classList.remove('is-over')));
  });

  form.addEventListener('invalid', () => form.classList.add('is-checked'), true);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('is-sent');
    const sent = root.querySelector('.ad-apply__sent');
    sent.textContent = 'Thank you. This is where the application will be confirmed. In this prototype, nothing was sent.';
    sent.focus({ preventScroll: true });
    sent.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
    ScrollTrigger.refresh(); // the sections below have moved
  });

  if (reduced) return;
  const items = [...root.querySelectorAll('[data-item]')];
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    start: 'top 85%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity' }),
  });
}
