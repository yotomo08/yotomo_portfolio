/* I apply the shared site theme before rendering so dark mode does not flash light. */
(function initialiseTheme() {
  /* localStorage can throw (blocked storage, strict private mode) — fail soft. */
  try {
    const savedTheme = localStorage.getItem('site-theme');
    if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
  } catch (storageError) { /* fall through to the default light theme */ }
})();
