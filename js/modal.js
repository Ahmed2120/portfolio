/**
 * Case Study Modal & Image Lightbox (Bilingual EN / AR)
 */
(function (app) {
  let modalBackdrop;
  let modalTitle;
  let modalBody;
  let lightbox;
  let lightboxImg;

  app.initModals = function () {
    modalBackdrop = document.getElementById('project-modal');
    modalTitle = document.getElementById('modal-title');
    modalBody = document.getElementById('modal-body');
    lightbox = document.getElementById('image-lightbox');
    lightboxImg = document.getElementById('lightbox-img');

    document.getElementById('modal-close')?.addEventListener('click', closeProjectModal);
    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);

    modalBackdrop?.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });

    lightbox?.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (lightbox?.classList.contains('is-open')) {
        closeLightbox();
      } else if (modalBackdrop?.classList.contains('is-open')) {
        closeProjectModal();
      }
    });
  };

  app.openProjectModal = function (project) {
    if (!modalBackdrop || !modalTitle || !modalBody) return;

    const title = app.pick(project.title);
    const overview = app.pick(project.overview);
    const features = app.pick(project.features) || [];
    const note = app.pick(project.note);

    modalTitle.textContent = title;

    const gallery = project.images.length
      ? `<div class="modal-gallery">
          ${project.images
            .map(
              (src, idx) =>
                `<img src="${src}" alt="${title} screen ${idx + 1}" class="js-modal-zoom" loading="lazy" />`
            )
            .join('')}
        </div>`
      : `<div class="modal-note">
          <strong>${app.t('modalMockupReminder')}</strong> ${app.t('modalMockupReminderBody')}
        </div>`;

    const noteHTML = note ? `<div class="modal-note">${note}</div>` : '';

    const links = [];
    if (project.links?.playStore) {
      links.push(
        `<a href="${project.links.playStore}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
          <i class="fa-brands fa-google-play"></i> Google Play
        </a>`
      );
    }
    if (project.links?.appStore) {
      links.push(
        `<a href="${project.links.appStore}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          <i class="fa-brands fa-apple"></i> App Store
        </a>`
      );
    }
    if (project.links?.github) {
      links.push(
        `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          <i class="fa-brands fa-github"></i> ${app.t('githubBtn')}
        </a>`
      );
    }

    modalBody.innerHTML = `
      ${gallery}
      <div>
        <h4 class="modal-section-title">${app.t('modalOverview')}</h4>
        <p style="color: var(--text-secondary);">${overview}</p>
      </div>
      ${noteHTML}
      <div>
        <h4 class="modal-section-title">${app.t('modalFeatures')}</h4>
        <ul class="modal-features">
          ${features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 class="modal-section-title">${app.t('modalTech')}</h4>
        <div class="project-card__tech">
          ${project.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.65rem; padding-top:0.5rem;">
        ${links.join('')}
      </div>
    `;

    modalBody.querySelectorAll('.js-modal-zoom').forEach((img) => {
      img.addEventListener('click', () => app.openLightbox(img.src, title));
    });

    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  function closeProjectModal() {
    modalBackdrop?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  app.openLightbox = function (src, alt = 'App mockup') {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('is-open');
  };

  function closeLightbox() {
    lightbox?.classList.remove('is-open');
  }
})((window.PortfolioApp = window.PortfolioApp || {}));
