/**
 * Interactive JS Tricks: Cursor Spotlight, Magnetic Buttons & 3D Card Tilt
 */
(function (app) {
  app.initCursorEffects = function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isTouch) return;

    initSpotlight();
    initMagneticButtons();
    app.initTiltCards();
  };

  function initSpotlight() {
    const spotlight = document.querySelector('.cursor-spotlight');
    if (!spotlight) return;

    window.addEventListener(
      'pointermove',
      (e) => {
        spotlight.style.opacity = '1';
        spotlight.style.left = `${e.clientX}px`;
        spotlight.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      spotlight.style.opacity = '0';
    });
  }

  function initMagneticButtons() {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  app.initTiltCards = function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isTouch) return;

    document.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = 'true';

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-py * 6).toFixed(2);
        const rotateY = (px * 6).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };
})((window.PortfolioApp = window.PortfolioApp || {}));
