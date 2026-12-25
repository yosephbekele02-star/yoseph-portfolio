const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelector('.copy-btn').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const email = button.dataset.copy;
  const feedback = document.querySelector('.copy-feedback');
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = 'Email address copied.';
    button.textContent = 'Copied!';
  } catch {
    feedback.textContent = 'Copy is unavailable in this browser. Select the email address above to copy it.';
  }
  window.setTimeout(() => { button.textContent = 'Copy email address'; }, 2200);
});

const lightbox = document.querySelector('.lightbox');
document.querySelector('.certificate-card').addEventListener('click', () => lightbox.showModal());
document.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && lightbox.open) lightbox.close(); });
document.querySelector('#year').textContent = new Date().getFullYear();
