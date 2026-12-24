/**
 * Filterable Projects Grid, Per-Card Carousel & Pending Mockup Previews (Bilingual EN / AR)
 */
(function (app) {
  let activeFilter = 'all';
  let tabsBound = false;

  app.initProjectsUI = function (projects) {
    const grid = document.getElementById('projects-grid');
    const tabs = document.querySelectorAll('.filter-tab');
    const countEl = document.getElementById('projects-count');
    if (!grid || !projects) return;

    const render = () => {
      const filtered =
        activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);

      if (countEl) {
        const fmt = app.t('showingCount');
        countEl.textContent = typeof fmt === 'function' ? fmt(filtered.length, projects.length) : '';
      }

      grid.innerHTML = filtered.map(createProjectCardHTML).join('');
      bindCardEvents(grid, filtered);
      app.initTiltCards?.();
      app.initRevealObserver?.();
    };

    if (!tabsBound) {
      tabsBound = true;
      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          tabs.forEach((t) => t.classList.remove('is-active'));
          tab.classList.add('is-active');
          activeFilter = tab.dataset.filter || 'all';
          render();
        });
      });
    }

    render();
  };

  function getCategoryLabel(category) {
    if (category === 'personal') return app.t('catPersonal');
    if (category === 'company') return app.t('catCompany');
    if (category === 'freelance') return app.t('catFreelance');
    return category;
  }

  function createProjectCardHTML(project) {
    const catLabel = getCategoryLabel(project.category);
    const title = app.pick(project.title);
    const badge = app.pick(project.badge);
    const tagline = app.pick(project.tagline);

    const mediaHTML = project.images.length
      ? createCarouselHTML(project, title)
      : createPendingPlaceholderHTML(project);

    const techHTML = project.tech
      .slice(0, 4)
      .map((t) => `<span class="tech-pill">${t}</span>`)
      .join('');

    const storeLinks = buildStoreLinksHTML(project.links);

    return `
      <article class="project-card tilt-card reveal" data-project-id="${project.id}">
        <div class="project-card__media">${mediaHTML}</div>
        <div class="project-card__body">
          <div class="project-card__meta">
            <span class="badge badge--${project.category}">${catLabel}</span>
            ${badge ? `<span class="badge badge--highlight">${badge}</span>` : ''}
          </div>
          <h3 class="project-card__title">${title}</h3>
          <p class="project-card__summary">${tagline}</p>
          <div class="project-card__tech">${techHTML}</div>
          <div class="project-card__actions">
            <button type="button" class="btn btn--primary btn--sm js-open-modal" data-id="${project.id}">
              <i class="fa-solid fa-layer-group" aria-hidden="true"></i> ${app.t('caseStudyBtn')}
            </button>
            ${storeLinks}
          </div>
        </div>
      </article>
    `;
  }

  function createCarouselHTML(project, title) {
    const hasMultiple = project.images.length > 1;
    const dots = hasMultiple
      ? `<div class="carousel-dots">${project.images
          .map((_, i) => `<span class="carousel-dot ${i === 0 ? 'is-active' : ''}"></span>`)
          .join('')}</div>`
      : '';

    const controls = hasMultiple
      ? `
        <div class="carousel-controls">
          <button type="button" class="carousel-btn js-prev-slide" aria-label="Previous screenshot">
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          ${dots}
          <button type="button" class="carousel-btn js-next-slide" aria-label="Next screenshot">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      `
      : '';

    return `
      <img
        src="${project.images[0]}"
        alt="${title} mockup"
        class="project-card__slide js-zoom-img"
        data-index="0"
        loading="lazy"
      />
      ${controls}
    `;
  }

  function createPendingPlaceholderHTML(project) {
    const scene =
      project.placeholderType === 'bricks'
        ? `
          <div class="bricks-preview" aria-hidden="true">
            <div class="bricks-row">
              <span class="brick"></span><span class="brick brick--2"></span><span class="brick brick--3"></span><span class="brick"></span><span class="brick brick--2"></span>
            </div>
            <div class="bricks-row">
              <span class="brick brick--3"></span><span class="brick"></span><span class="brick brick--2"></span><span class="brick brick--3"></span><span class="brick"></span>
            </div>
            <div class="bricks-ball"></div>
            <div class="bricks-paddle"></div>
          </div>
        `
        : `
          <div class="attendance-preview" aria-hidden="true">
            <span class="att-day att-day--ok">01</span><span class="att-day att-day--ok">02</span><span class="att-day att-day--late">03</span><span class="att-day att-day--ok">04</span><span class="att-day att-day--ok">05</span><span class="att-day">06</span><span class="att-day">07</span>
            <span class="att-day att-day--ok">08</span><span class="att-day att-day--ok">09</span><span class="att-day att-day--ok">10</span><span class="att-day att-day--late">11</span><span class="att-day att-day--ok">12</span><span class="att-day">13</span><span class="att-day">14</span>
          </div>
        `;

    return `
      <div class="mockup-placeholder">
        <span class="mockup-placeholder__badge">
          <i class="fa-regular fa-images" aria-hidden="true"></i> ${app.t('pendingBadge')}
        </span>
        ${scene}
        <span style="font-size:0.78rem; color:#94a3b8;">${app.t('pendingSub')}</span>
      </div>
    `;
  }

  function buildStoreLinksHTML(links = {}) {
    const parts = [];
    if (links.playStore) {
      parts.push(
        `<a href="${links.playStore}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          <i class="fa-brands fa-google-play" aria-hidden="true"></i> ${app.t('playBtn')}
        </a>`
      );
    }
    if (links.appStore) {
      parts.push(
        `<a href="${links.appStore}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          <i class="fa-brands fa-apple" aria-hidden="true"></i> ${app.t('appStoreBtn')}
        </a>`
      );
    }
    if (links.github) {
      parts.push(
        `<a href="${links.github}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          <i class="fa-brands fa-github" aria-hidden="true"></i> ${app.t('githubBtn')}
        </a>`
      );
    }
    return parts.join('');
  }

  function bindCardEvents(grid, projects) {
    const byId = new Map(projects.map((p) => [p.id, p]));

    grid.querySelectorAll('.js-open-modal').forEach((btn) => {
      btn.addEventListener('click', () => {
        const project = byId.get(btn.dataset.id);
        if (project) app.openProjectModal?.(project);
      });
    });

    grid.querySelectorAll('.project-card').forEach((card) => {
      const project = byId.get(card.dataset.projectId);
      if (!project || !project.images.length) return;

      const img = card.querySelector('.project-card__slide');
      const dots = card.querySelectorAll('.carousel-dot');

      const setSlide = (nextIdx) => {
        const len = project.images.length;
        const idx = (nextIdx + len) % len;
        img.src = project.images[idx];
        img.dataset.index = String(idx);
        dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      };

      card.querySelector('.js-prev-slide')?.addEventListener('click', (e) => {
        e.stopPropagation();
        setSlide(Number(img.dataset.index || 0) - 1);
      });

      card.querySelector('.js-next-slide')?.addEventListener('click', (e) => {
        e.stopPropagation();
        setSlide(Number(img.dataset.index || 0) + 1);
      });

      img?.addEventListener('click', () => app.openLightbox?.(img.src, app.pick(project.title)));
    });
  }
})((window.PortfolioApp = window.PortfolioApp || {}));
