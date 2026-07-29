/* I apply the shared site theme before rendering so dark mode does not flash light. */
(function initialiseTheme() {
  const savedTheme = localStorage.getItem('site-theme');
  if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
})();
