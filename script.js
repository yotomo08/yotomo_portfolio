/* ---------- Shared element references ---------- */
const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
const cvButton = document.querySelector('.cv-button');

/* Keep the theme button accessible and use the same storage key across the group site. */
function updateThemeButton(darkModeEnabled) {
  themeButton.setAttribute('aria-pressed', String(darkModeEnabled));
  themeButton.setAttribute('aria-label', darkModeEnabled ? 'Switch to light theme' : 'Switch to dark theme');
}
updateThemeButton(root.dataset.theme === 'dark');

themeButton.addEventListener('click', () => {
  const darkModeEnabled = root.dataset.theme !== 'dark';
  root.dataset.theme = darkModeEnabled ? 'dark' : 'light';
  /* Blocked storage (private mode etc.) must not break the toggle itself. */
  try { localStorage.setItem('site-theme', darkModeEnabled ? 'dark' : 'light'); } catch (storageError) { /* theme still applies for this page view */ }
  updateThemeButton(darkModeEnabled);
});

/* Mobile navigation supports the button, links, outside taps and the Escape key. */
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const menuIsOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(menuIsOpen));
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('click', (event) => {
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menuButton.focus(); }
});

/* The CV button uses my dedicated print stylesheet and allows Save as PDF. */
cvButton.addEventListener('click', () => window.print());
document.querySelector('#current-year').textContent = new Date().getFullYear();
