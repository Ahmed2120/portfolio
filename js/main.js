/**
 * Portfolio Entry Point: Hydrates Bilingual Profile Sections & Initializes Interactive Modules
 */
(function (app, data) {
  document.documentElement.classList.add('js-ready');

  document.addEventListener('DOMContentLoaded', () => {
    const profile = data.PROFILE;
    const projects = data.PROJECTS;

    const renderDynamicSections = () => {
      renderStats(profile.stats);
      renderExperience(profile.experience);
      renderSkills(profile.skills);
      renderEducationAndCerts(profile.education, profile.certificates);
      app.initProjectsUI(projects);
      app.initHeroTyping(app.pick(profile.roles));
      app.initRevealObserver?.();
    };

    app.initI18n(() => {
      renderDynamicSections();
    });

    renderDynamicSections();
    app.initTheme();
    app.initModals();
    app.initScrollAnimations();
    app.initCursorEffects();
    app.initContact(profile.email);
  });

  function renderStats(stats) {
    const container = document.getElementById('stats-grid');
    if (!container || !stats) return;

    container.innerHTML = stats
      .map(
        (s) => `
        <div class="stat-card reveal">
          <div class="stat-card__value gradient-text" data-counter="${s.value}" data-suffix="${s.suffix}">
            0${s.suffix}
          </div>
          <div class="stat-card__label">${app.pick(s.label)}</div>
        </div>
      `
      )
      .join('');
  }

  function renderExperience(experience) {
    const container = document.getElementById('experience-timeline');
    if (!container || !experience) return;

    container.innerHTML = experience
      .map(
        (exp) => `
        <article class="timeline-item reveal">
          <div>
            <div class="timeline-item__period">${app.pick(exp.period)}</div>
            <div class="timeline-item__company">${app.pick(exp.company)}</div>
          </div>
          <div>
            <h3 class="timeline-item__role">${app.pick(exp.role)}</h3>
            <ul class="timeline-item__points">
              ${(app.pick(exp.points) || []).map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderSkills(skills) {
    const container = document.getElementById('skills-grid');
    if (!container || !skills) return;

    container.innerHTML = skills
      .map(
        (group) => `
        <div class="skill-group reveal">
          <h3 class="skill-group__title">
            <i class="fa-solid fa-code-branch" style="color: var(--accent-primary);" aria-hidden="true"></i>
            ${app.pick(group.group)}
          </h3>
          <div class="skill-tags">
            ${group.items.map((item) => `<span class="skill-tag">${item}</span>`).join('')}
          </div>
        </div>
      `
      )
      .join('');
  }

  function renderEducationAndCerts(education, certificates) {
    const eduEl = document.getElementById('education-card');
    const certEl = document.getElementById('certificates-list');
    const eduBadge = app.getLang() === 'ar' ? 'التعليم' : 'Education';

    if (eduEl && education) {
      eduEl.innerHTML = `
        <span class="badge badge--personal" style="margin-bottom:0.85rem;">${eduBadge}</span>
        <h3 style="font-family:var(--font-display); font-size:1.3rem; margin-bottom:0.35rem;">${app.pick(education.degree)}</h3>
        <p style="color:var(--text-secondary); margin-bottom:0.75rem;">${app.pick(education.school)}</p>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          <span class="tech-pill">${app.pick(education.year)}</span>
          <span class="tech-pill">${app.pick(education.grade)}</span>
        </div>
      `;
    }

    if (certEl && certificates) {
      certEl.innerHTML = certificates
        .map(
          (c) => `
          <div class="cert-item reveal">
            <div>
              <div class="cert-item__title">${c.title}</div>
              <div class="cert-item__meta">${c.issuer}</div>
            </div>
            <span class="tech-pill">${c.date}</span>
          </div>
        `
        )
        .join('');
    }
  }
})((window.PortfolioApp = window.PortfolioApp || {}), (window.PortfolioData = window.PortfolioData || {}));
