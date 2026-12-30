/**
 * Theme Switcher (Dark / Light) with localStorage persistence
 */
(function (app) {
  const STORAGE_KEY = 'ahmad-portfolio-theme-v2';

  app.initTheme = function () {
    const toggleBtn = document.getElementById('theme-toggle');
    const saved = localStorage.getItem(STORAGE_KEY) || 'light';
    applyTheme(saved, toggleBtn);

    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, toggleBtn);
      localStorage.setItem(STORAGE_KEY, next);
    });
  };

  function applyTheme(theme, toggleBtn) {
    document.documentElement.setAttribute('data-theme', theme);
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    toggleBtn.innerHTML =
      theme === 'dark'
        ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
  }
})((window.PortfolioApp = window.PortfolioApp || {}));
