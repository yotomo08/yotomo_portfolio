/* I apply the shared site theme before rendering so dark mode does not flash light. */
(function initialiseTheme() {
  /* localStorage can throw (blocked storage, strict private mode) — fail soft. */
  try {
    const savedTheme = localStorage.getItem('site-theme');
    /* Always set the attribute, light included — the theme toggle's half-circle swap rules key off it. */
    document.documentElement.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';
  } catch (storageError) { /* fall through to the default light theme */ }
})();
