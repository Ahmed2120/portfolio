/**
 * Contact Actions: Copy to Clipboard, Toast Feedback & Mailto Form
 */
(function (app) {
  let toastTimer;

  app.showToast = function (message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };

  app.initContact = function (email) {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy;
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          app.showToast(`Copied ${value} to clipboard`);
        } catch {
          app.showToast(value);
        }
      });
    });

    const form = document.getElementById('contact-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value.trim() || 'Visitor';
      const senderEmail = document.getElementById('contact-email')?.value.trim() || '';
      const message = document.getElementById('contact-message')?.value.trim() || '';

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\n${message}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      app.showToast('Opening your email client...');
      form.reset();
    });
  };
})((window.PortfolioApp = window.PortfolioApp || {}));
