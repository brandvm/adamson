// Contact form: no animation. Fields are checked by the browser; the message is not sent anywhere yet.
export default function init(root) {
  const form = root.querySelector('form');
  form.addEventListener('invalid', () => form.classList.add('is-checked'), true);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('is-sent');
    const sent = form.querySelector('.ad-contact__sent');
    sent.textContent = 'Thank you. This is where the reply will be confirmed. In this prototype, nothing was sent.';
    sent.focus();
  });
}
