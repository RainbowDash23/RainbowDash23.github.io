import { SITE_CONFIG } from './config.js';
import { TRANSLATIONS } from './i18n.js';
import { initHeroParticles } from './particles.js';
import { PROJECTS } from './projects.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

let particlesController = null;

const state = {
  lang: 'es',
  theme: 'dark',
  category: 'all',
  activeSection: null,
  menuOpen: false,
  emailCopied: false,
  copyResetTimer: null,
};

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (_err) {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (_err) {
    /* Storage may be unavailable in private contexts */
  }
}

function isSafeHttpsUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch (_err) {
    return false;
  }
}

function createSvgIcon(paths, size = 16) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  for (const d of paths) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
  }
  return svg;
}

const ICONS = Object.freeze({
  arrowUpRight: ['M7 17L17 7', 'M8 7h9v9'],
  code: ['M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  sun: ['M12 4v2', 'M12 18v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41', 'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
  moon: ['M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'],
});

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && part in acc ? acc[part] : undefined), obj);
}

function getDict() {
  return TRANSLATIONS[state.lang] || TRANSLATIONS.es;
}

function announceLive(elementId, message) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = '';
  window.requestAnimationFrame(() => {
    el.textContent = message;
  });
}

function updateThemeUI() {
  const dict = getDict();
  const root = document.documentElement;
  root.setAttribute('data-theme', state.theme);

  const toggleBtn = document.getElementById('theme-toggle');
  const iconSlot = document.getElementById('theme-toggle-icon');
  if (toggleBtn && iconSlot) {
    const isDark = state.theme === 'dark';
    const label = isDark ? dict.a11y.switchToLight : dict.a11y.switchToDark;
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.setAttribute('title', label);
    toggleBtn.setAttribute('aria-pressed', String(!isDark));
    iconSlot.replaceChildren(createSvgIcon(isDark ? ICONS.sun : ICONS.moon, 18));
  }

  if (particlesController) {
    particlesController.setTheme(state.theme);
  }
}

function updateLanguageUI() {
  const dict = getDict();
  document.documentElement.setAttribute('lang', state.lang);
  document.title = dict.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', dict.meta.description);
  }

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    const val = getNestedValue(dict, key);
    if (typeof val === 'string') {
      node.textContent = val;
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    const key = node.getAttribute('data-i18n-aria');
    const val = getNestedValue(dict, key);
    if (typeof val === 'string') {
      node.setAttribute('aria-label', val);
    }
  });

  const langBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-toggle-label');
  if (langBtn && langLabel) {
    const nextLabel = state.lang === 'es' ? dict.a11y.switchLangToEn : dict.a11y.switchLangToEs;
    langBtn.setAttribute('aria-label', nextLabel);
    langBtn.setAttribute('title', nextLabel);
    langLabel.textContent = state.lang === 'es' ? 'EN' : 'ES';
  }

  const menuToggle = document.getElementById('mobile-menu-toggle');
  if (menuToggle) {
    menuToggle.setAttribute(
      'aria-label',
      state.menuOpen ? dict.a11y.closeMenu : dict.a11y.openMenu
    );
  }

  if (state.emailCopied) {
    const copyTextEl = document.getElementById('copy-email-label');
    if (copyTextEl) {
      copyTextEl.textContent = dict.contact.copiedEmail;
    }
  }

  renderCapabilities();
  renderFilterButtons();
  renderProjects(false);
  renderCredentials();
  syncExternalSocialLinks();
  updateThemeUI();
}

function renderCapabilities() {
  const dict = getDict().capabilities;
  const list1 = document.getElementById('pillar-1-list');
  const list2 = document.getElementById('pillar-2-list');

  const fillList = (container, items) => {
    if (!container) return;
    const fragment = document.createDocumentFragment();
    for (const itemText of items) {
      const li = document.createElement('li');
      li.className = 'capability-item';

      const iconWrap = document.createElement('span');
      iconWrap.className = 'capability-bullet';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.appendChild(createSvgIcon(ICONS.check, 14));

      const span = document.createElement('span');
      span.textContent = itemText;

      li.append(iconWrap, span);
      fragment.appendChild(li);
    }
    container.replaceChildren(fragment);
  };

  fillList(list1, dict.pillar1Items);
  fillList(list2, dict.pillar2Items);
}

function renderFilterButtons() {
  const container = document.getElementById('project-filters');
  if (!container) return;

  const dict = getDict().projects.filters;
  const order = ['all', 'cybersecurity', 'fullstack', 'desktop'];
  const fragment = document.createDocumentFragment();

  for (const key of order) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.dataset.filter = key;
    const isActive = state.category === key;
    btn.setAttribute('aria-pressed', String(isActive));
    if (isActive) {
      btn.classList.add('is-active');
    }
    btn.textContent = dict[key];
    fragment.appendChild(btn);
  }

  container.replaceChildren(fragment);
}

function buildActionLink(href, label, variant, iconPaths, a11ySuffix) {
  const link = document.createElement('a');
  link.className = `btn btn--${variant} btn--sm`;
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `${label} (${a11ySuffix})`);

  const textSpan = document.createElement('span');
  textSpan.textContent = label;

  const iconCircle = document.createElement('span');
  iconCircle.className = 'btn-icon-circle';
  iconCircle.setAttribute('aria-hidden', 'true');
  iconCircle.appendChild(createSvgIcon(iconPaths, 14));

  link.append(textSpan, iconCircle);
  return link;
}

function createProjectCard(project, dict, a11ySuffix, isHeroSpan) {
  const localized = project[state.lang] || project.es;

  const shell = document.createElement('article');
  shell.className = isHeroSpan
    ? 'bezel-shell project-card project-card--featured'
    : 'bezel-shell project-card';

  const core = document.createElement('div');
  core.className = 'bezel-core project-card__core';

  const mediaWrap = document.createElement('div');
  mediaWrap.className = 'project-card__media';

  const img = document.createElement('img');
  img.src = project.image;
  img.alt = localized.alt;
  img.width = project.width;
  img.height = project.height;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.className = 'project-card__img';
  mediaWrap.appendChild(img);

  const body = document.createElement('div');
  body.className = 'project-card__body';

  const metaRow = document.createElement('div');
  metaRow.className = 'project-card__meta';

  const catTag = document.createElement('span');
  catTag.className = 'tag-pill';
  catTag.textContent = localized.categoryLabel;
  metaRow.appendChild(catTag);

  if (project.featured) {
    const featTag = document.createElement('span');
    featTag.className = 'tag-pill tag-pill--accent';
    featTag.textContent = dict.featuredBadge;
    metaRow.appendChild(featTag);
  }

  const title = document.createElement('h3');
  title.className = 'project-card__title';
  title.textContent = localized.title;

  const summary = document.createElement('p');
  summary.className = 'project-card__summary';
  summary.textContent = localized.summary;

  const highlight = document.createElement('p');
  highlight.className = 'project-card__highlight';
  highlight.textContent = localized.highlight;

  const stackList = document.createElement('ul');
  stackList.className = 'tech-list';
  for (const tech of project.stack) {
    const li = document.createElement('li');
    li.className = 'tech-chip';
    li.textContent = tech;
    stackList.appendChild(li);
  }

  const actions = document.createElement('div');
  actions.className = 'project-card__actions';

  if (isSafeHttpsUrl(project.demoUrl)) {
    actions.appendChild(
      buildActionLink(project.demoUrl, dict.demoAction, 'primary', ICONS.arrowUpRight, a11ySuffix)
    );
  }
  if (isSafeHttpsUrl(project.repoUrl)) {
    actions.appendChild(
      buildActionLink(
        project.repoUrl,
        dict.repoAction,
        project.demoUrl ? 'ghost' : 'secondary',
        ICONS.code,
        a11ySuffix
      )
    );
  }

  body.append(metaRow, title, summary, highlight, stackList, actions);
  core.append(mediaWrap, body);
  shell.appendChild(core);
  return shell;
}

function renderProjects(shouldAnnounce) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const dict = getDict();
  const projectsDict = dict.projects;
  const filtered =
    state.category === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(state.category));

  const fragment = document.createDocumentFragment();
  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = projectsDict.emptyMessage;
    fragment.appendChild(empty);
  } else {
    for (const project of filtered) {
      const isHeroSpan = project.featured && (state.category === 'all' || state.category === 'cybersecurity');
      fragment.appendChild(
        createProjectCard(project, projectsDict, dict.a11y.externalOpensNewTab, isHeroSpan)
      );
    }
  }

  grid.replaceChildren(fragment);

  if (shouldAnnounce) {
    const catName = projectsDict.filters[state.category] || state.category;
    const template =
      filtered.length === 1 ? projectsDict.countSingle : projectsDict.countAnnouncement;
    const message = template
      .replace('{count}', String(filtered.length))
      .replace('{category}', catName);
    announceLive('projects-live-region', message);
  }
}

function renderCredentials() {
  const list = document.getElementById('credentials-list');
  if (!list) return;

  const dict = getDict();
  const credDict = dict.credentials;
  const fragment = document.createDocumentFragment();

  for (const item of credDict.items) {
    const li = document.createElement('li');
    li.className = 'bezel-shell credential-card';

    const core = document.createElement('div');
    core.className = 'bezel-core credential-card__core';

    const header = document.createElement('div');
    header.className = 'credential-card__header';

    const metaLeft = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'credential-card__title';
    title.textContent = item.title;

    const issuer = document.createElement('p');
    issuer.className = 'credential-card__issuer';
    issuer.textContent = `${item.issuer} · ${item.date}`;

    metaLeft.append(title, issuer);

    const badge = document.createElement('span');
    badge.className =
      item.status === 'verified'
        ? 'tag-pill tag-pill--success'
        : item.status === 'in-progress'
          ? 'tag-pill tag-pill--accent'
          : 'tag-pill';
    badge.textContent =
      item.status === 'verified'
        ? credDict.completedBadge
        : item.status === 'in-progress'
          ? credDict.inProgressBadge
          : credDict.courseBadge;

    header.append(metaLeft, badge);

    const desc = document.createElement('p');
    desc.className = 'credential-card__summary';
    desc.textContent = item.summary;

    core.append(header, desc);

    if (isSafeHttpsUrl(item.verifyUrl)) {
      const footer = document.createElement('div');
      footer.className = 'credential-card__footer';
      footer.appendChild(
        buildActionLink(
          item.verifyUrl,
          credDict.verifyLink,
          'ghost',
          ICONS.arrowUpRight,
          dict.a11y.externalOpensNewTab
        )
      );
      core.appendChild(footer);
    }

    li.appendChild(core);
    fragment.appendChild(li);
  }

  list.replaceChildren(fragment);
}

function syncExternalSocialLinks() {
  const dict = getDict();
  const suffix = dict.a11y.externalOpensNewTab;
  const hasLinkedin = isSafeHttpsUrl(SITE_CONFIG.linkedinUrl);

  document.querySelectorAll('[data-config-linkedin]').forEach((el) => {
    if (hasLinkedin) {
      el.hidden = false;
      el.setAttribute('href', SITE_CONFIG.linkedinUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      el.setAttribute('aria-label', `${dict.contact.linkedinAction} (${suffix})`);
    } else {
      el.hidden = true;
    }
  });

  document.querySelectorAll('[data-config-github]').forEach((el) => {
    if (isSafeHttpsUrl(SITE_CONFIG.githubUrl)) {
      el.setAttribute('href', SITE_CONFIG.githubUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      el.setAttribute('aria-label', `${dict.contact.githubAction} (${suffix})`);
    }
  });
}

function getDrawerFocusables(drawer) {
  return Array.from(
    drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el instanceof HTMLElement && !el.hidden);
}

function setBackgroundInert(isInert) {
  const targets = [
    document.querySelector('.skip-link'),
    document.querySelector('header'),
    document.querySelector('main'),
    document.querySelector('footer'),
  ];
  for (const el of targets) {
    if (!el) continue;
    if ('inert' in el) {
      el.inert = isInert;
    }
    if (isInert) {
      el.setAttribute('inert', '');
    } else {
      el.removeAttribute('inert');
    }
  }
}

function setMobileMenuOpen(open, restoreFocus = false) {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  if (!toggleBtn || !drawer || !backdrop) return;

  state.menuOpen = open;
  const dict = getDict();

  if (!open) {
    setBackgroundInert(false);
  }

  toggleBtn.setAttribute('aria-expanded', String(open));
  toggleBtn.setAttribute('aria-label', open ? dict.a11y.closeMenu : dict.a11y.openMenu);
  drawer.classList.toggle('is-open', open);
  backdrop.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  backdrop.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('no-scroll', open);

  if (open) {
    setBackgroundInert(true);
    window.requestAnimationFrame(() => {
      if (!state.menuOpen) return;
      const closeBtn = document.getElementById('mobile-drawer-close');
      const focusTarget =
        closeBtn instanceof HTMLElement ? closeBtn : getDrawerFocusables(drawer)[0];
      if (focusTarget instanceof HTMLElement) {
        focusTarget.focus();
      }
    });
  } else if (restoreFocus) {
    toggleBtn.focus();
  }
}

async function handleCopyEmail() {
  const dict = getDict().contact;
  const copyBtn = document.getElementById('copy-email-btn');
  const copyTextEl = document.getElementById('copy-email-label');
  if (!copyBtn || !copyTextEl) return;

  let copied = false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      copied = true;
    }
  } catch (_err) {
    copied = false;
  }

  if (!copied) {
    try {
      const temp = document.createElement('textarea');
      temp.value = SITE_CONFIG.email;
      temp.setAttribute('readonly', '');
      temp.className = 'sr-only';
      document.body.appendChild(temp);
      temp.select();
      copied = document.execCommand('copy');
      document.body.removeChild(temp);
    } catch (_err) {
      copied = false;
    }
  }

  if (state.copyResetTimer) {
    window.clearTimeout(state.copyResetTimer);
  }

  if (copied) {
    state.emailCopied = true;
    copyBtn.classList.add('is-copied');
    copyTextEl.textContent = dict.copiedEmail;
    announceLive('contact-live-region', dict.copySuccessAnnouncement);
    state.copyResetTimer = window.setTimeout(() => {
      state.emailCopied = false;
      state.copyResetTimer = null;
      copyBtn.classList.remove('is-copied');
      copyTextEl.textContent = getDict().contact.copyEmail;
    }, 2600);
  } else {
    announceLive('contact-live-region', dict.copyErrorAnnouncement);
  }
}

function setActiveNavSection(sectionId) {
  if (state.activeSection === sectionId) return;
  state.activeSection = sectionId;

  document.querySelectorAll('[data-nav-section]').forEach((link) => {
    const isMatch = Boolean(sectionId) && link.getAttribute('data-nav-section') === sectionId;
    link.classList.toggle('is-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function initNavScrollSpy() {
  const sectionIds = ['about', 'projects', 'capabilities', 'credentials', 'contact'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el) => el instanceof HTMLElement);
  const hero = document.getElementById('hero');

  if (sections.length === 0 || typeof IntersectionObserver !== 'function') {
    return;
  }

  const ratios = new Map();
  let heroVisible = true;

  const pickActiveSection = () => {
    let bestId = null;
    let bestRatio = 0;

    for (const id of sectionIds) {
      const r = ratios.get(id) || 0;
      if (r > bestRatio) {
        bestRatio = r;
        bestId = id;
      }
    }

    if (bestId && bestRatio > 0) {
      setActiveNavSection(bestId);
      return;
    }

    if (heroVisible) {
      setActiveNavSection(null);
    }
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      }
      pickActiveSection();
    },
    {
      rootMargin: '-22% 0px -48% 0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75],
    }
  );

  for (const sec of sections) {
    sectionObserver.observe(sec);
  }

  if (hero instanceof HTMLElement) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          heroVisible = entry.isIntersecting;
        }
        pickActiveSection();
      },
      { threshold: 0.4 }
    );
    heroObserver.observe(hero);
  }

  document.querySelectorAll('[data-nav-section]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('data-nav-section');
      if (targetId) {
        setActiveNavSection(targetId);
      }
    });
  });
}

function initScrollReveals() {
  const nodes = document.querySelectorAll('.reveal');
  if (nodes.length === 0) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || typeof IntersectionObserver !== 'function') {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((n) => observer.observe(n));
}

function bindEvents() {
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      safeStorageSet(SITE_CONFIG.storageKeys.theme, state.theme);
      updateThemeUI();
    });
  }

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      state.lang = state.lang === 'es' ? 'en' : 'es';
      safeStorageSet(SITE_CONFIG.storageKeys.lang, state.lang);
      updateLanguageUI();
    });
  }

  const filterBar = document.getElementById('project-filters');
  if (filterBar) {
    filterBar.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target.closest('button[data-filter]') : null;
      if (!target) return;
      const nextCat = target.getAttribute('data-filter');
      if (!nextCat || nextCat === state.category) return;
      state.category = nextCat;
      renderFilterButtons();
      renderProjects(true);
    });
  }

  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      void handleCopyEmail();
    });
  }

  const menuToggle = document.getElementById('mobile-menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      setMobileMenuOpen(!state.menuOpen, false);
    });
  }

  const drawerClose = document.getElementById('mobile-drawer-close');
  if (drawerClose) {
    drawerClose.addEventListener('click', () => {
      setMobileMenuOpen(false, true);
    });
  }

  const backdrop = document.getElementById('mobile-drawer-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      setMobileMenuOpen(false, true);
    });
  }

  const drawer = document.getElementById('mobile-drawer');
  if (drawer) {
    drawer.addEventListener('click', (event) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link) {
        setMobileMenuOpen(false, false);
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!state.menuOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      setMobileMenuOpen(false, true);
      return;
    }

    if (event.key === 'Tab' && drawer) {
      const focusables = getDrawerFocusables(drawer);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawer.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && state.menuOpen) {
      setMobileMenuOpen(false, false);
    }
  });
}

function hydrateStaticConfig() {
  const emailDisplay = document.getElementById('contact-email-display');
  if (emailDisplay) {
    emailDisplay.textContent = SITE_CONFIG.email;
  }

  document.querySelectorAll('[data-config-mailto]').forEach((el) => {
    el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
  });

  document.querySelectorAll('[data-config-github]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.githubUrl);
  });

  document.querySelectorAll('[data-config-cv="cyber"]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.cv.cybersecurity);
  });

  document.querySelectorAll('[data-config-cv="soft"]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.cv.software);
  });
}

function init() {
  const initialTheme = document.documentElement.getAttribute('data-theme');
  const savedTheme = safeStorageGet(SITE_CONFIG.storageKeys.theme);
  state.theme =
    savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : initialTheme === 'light'
        ? 'light'
        : 'dark';

  const initialLang = document.documentElement.getAttribute('lang');
  const savedLang = safeStorageGet(SITE_CONFIG.storageKeys.lang);
  state.lang =
    savedLang === 'en' || savedLang === 'es'
      ? savedLang
      : initialLang === 'en'
        ? 'en'
        : 'es';

  document.documentElement.classList.add('js-ready');
  particlesController = initHeroParticles('hero-particles');
  hydrateStaticConfig();
  bindEvents();
  updateLanguageUI();
  initNavScrollSpy();
  initScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
