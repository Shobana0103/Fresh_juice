const modal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');

function openLogin() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  loginMessage.textContent = '';
  document.getElementById('email').focus();
}
function closeLogin() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
document.getElementById('openLogin').addEventListener('click', openLogin);
document.getElementById('closeLogin').addEventListener('click', closeLogin);
modal.addEventListener('click', event => {
  if (event.target === modal) closeLogin();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLogin();
});

loginForm.addEventListener('submit', async event => {
  event.preventDefault();
  loginMessage.classList.remove('success');
  loginMessage.textContent = 'Checking your details...';

  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;

  try {
    // users.json must be served from the same folder (use VS Code Live Server).
    const response = await fetch('./users.json');
    if (!response.ok) throw new Error('Could not load users.json');
    const data = await response.json();
    const user = data.users.find(account =>
      account.email.toLowerCase() === email && account.password === password
    );

    if (user) {
      loginMessage.textContent = `Welcome, ${user.name}! You are logged in.`;
      loginMessage.classList.add('success');
      loginForm.reset();
    } else {
      loginMessage.textContent = 'Email or password is incorrect. Please try again.';
    }
  } catch (error) {
    loginMessage.textContent = 'Could not load login data. Start the site with Live Server.';
  }
});

document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('orderMessage').textContent =
      `${button.dataset.juice} added to your order. Thanks for choosing FreshSip!`;
  });
});

document.getElementById('newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('newsletterMessage').textContent =
    'Thank you for subscribing to FreshSip updates!';
  event.target.reset();
});

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('mainNav').classList.toggle('open');
});
document.querySelectorAll('#mainNav a').forEach(link => {
  link.addEventListener('click', () => document.getElementById('mainNav').classList.remove('open'));
});
