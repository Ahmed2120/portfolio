/**
 * Hero Role Typewriter Effect (supports live language switch)
 */
(function (app) {
  let timerId = null;

  app.initHeroTyping = function (roles) {
    const target = document.getElementById('hero-typing-text');
    if (timerId) clearTimeout(timerId);
    if (!target || !roles || !roles.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIdx];
      target.textContent = current.slice(0, charIdx);

      if (!deleting && charIdx < current.length) {
        charIdx++;
        timerId = setTimeout(tick, 55);
        return;
      }

      if (!deleting && charIdx === current.length) {
        deleting = true;
        timerId = setTimeout(tick, 1800);
        return;
      }

      if (deleting && charIdx > 0) {
        charIdx--;
        timerId = setTimeout(tick, 32);
        return;
      }

      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      timerId = setTimeout(tick, 320);
    };

    tick();
  };
})((window.PortfolioApp = window.PortfolioApp || {}));
