const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
const cvButton = document.querySelector('.cv-button');

const savedTheme = localStorage.getItem('motoyoshi-theme');
if (savedTheme === 'dark') {
  root.dataset.theme = 'dark';
  themeButton.setAttribute('aria-pressed', 'true');
  themeButton.setAttribute('aria-label', 'Switch to light theme');
}

themeButton.addEventListener('click', () => {
  const darkModeEnabled = root.dataset.theme !== 'dark';
  root.dataset.theme = darkModeEnabled ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(darkModeEnabled));
  themeButton.setAttribute('aria-label', darkModeEnabled ? 'Switch to light theme' : 'Switch to dark theme');
  localStorage.setItem('motoyoshi-theme', darkModeEnabled ? 'dark' : 'light');
});

menuButton.addEventListener('click', () => {
  const menuIsOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(menuIsOpen));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

cvButton.addEventListener('click', () => {
  window.print();
});

document.querySelector('#current-year').textContent = new Date().getFullYear();
