'use strict';

(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];

  const query = new URLSearchParams(location.search);
  let en = query.get('lang') !== 'zh';

  const t = (zh, eng) => (en ? eng : zh);
  const tr = (pair) => (Array.isArray(pair) ? pair[+en] : pair);
  const escapeText = (str) =>
    String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  const lineIcons = {
    mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
    file: '<path d="M14 2H6.5A1.5 1.5 0 0 0 5 3.5v17A1.5 1.5 0 0 0 6.5 22h11a1.5 1.5 0 0 0 1.5-1.5V7l-5-5Z"/><path d="M14 2v5h5M8.5 13h7M8.5 17h5"/>',
    globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15 5V4.4A1.4 1.4 0 0 0 13.6 3H4.5A1.5 1.5 0 0 0 3 4.5v9a1.5 1.5 0 0 0 1.5 1.5H5"/>',
    done: '<path d="m4 12 5 5L20 6"/>',
    bili: '<rect x="2" y="6.5" width="20" height="15" rx="4"/><path d="m7 2 4 4m6-4-4 4M8 12v3m8-3v3" stroke-width="2.3"/>',
    github: '<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.14c-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.27-1.68-1.27-1.68-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.25.45-2.28 1.18-3.09-.12-.3-.51-1.47.12-3.05 0 0 .97-.32 3.16 1.18A11 11 0 0 1 12 6.34a11 11 0 0 1 2.88.38c2.2-1.5 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.05.73.81 1.18 1.84 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.07.78 2.14v3.14c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .8Z"/>',
    zhihu: '<text stroke="none" x="12" y="20" font-size="21" font-family="Microsoft YaHei,sans-serif" font-weight="700" text-anchor="middle" fill="currentColor">知</text>',
    menu: '<path d="M2 7h20M2 16h20"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>'
  };

  const icon = (name, size = 20) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lineIcons[name]}</svg>`;

  const logo = `<svg class="logo" aria-hidden="true" viewBox="0 0 64 54"><g fill="none" stroke="currentColor" transform="rotate(-24 32 27)"><path stroke-width="2.5" d="M16.8 28a15.25 15.25 0 1 1 30.4 0M19.2 35a15.25 15.25 0 0 0 25.6 0"/><path stroke-width="2.3" d="M14 22C-1 24-4 31 32 31s33-7 18-9"/><path d="M21 23a11.7 11.7 0 0 1 22 0"/></g><circle cx="49" cy="7" r="3.35" fill="var(--accent)"/></svg>`;

  const externalLink = (url, label, className = '', title = '') =>
    `<a class="${className}" href="${escapeText(url)}" target="_blank" rel="noopener noreferrer"${title ? ` aria-label="${escapeText(title)}" title="${escapeText(title)}"` : ''}>${label}</a>`;

  function renderSocials(withHandles = false) {
    const items = [
      ['github', 'github', 'GitHub'],
      ['zhihu', 'zhihu', t('知乎', 'Zhihu')],
      ['bilibili', 'bili', 'Bilibili']
    ];
    return `<div class="socials">${items
      .map(([key, iconName, label]) => {
        const handle = profile.linkHandles?.[key];
        const textHtml = withHandles
          ? `<span>${label}${handle ? ` <small class="social-handle">(${escapeText(handle)})</small>` : ''}</span>`
          : '';
        return externalLink(profile.links[key], icon(iconName, withHandles ? 19 : 22) + textHtml, 'social', label);
      })
      .join('')}</div>`;
  }

  function renderIntro() {
    const universityLink = externalLink(tr(profile.universityURL), escapeText(tr(profile.university)), 'inline-link');
    const schoolLink = externalLink(tr(profile.schoolURL), escapeText(tr(profile.school)), 'inline-link');
    return escapeText(tr(profile.intro))
      .replace('{university}', universityLink)
      .replace('{school}', schoolLink);
  }

  function renderStudy() {
    const teacherLink = externalLink(tr(profile.advisorURL), escapeText(tr(profile.advisor)), 'teacher');
    return escapeText(tr(profile.study)).replace('{teacher}', teacherLink);
  }

  function renderPhoto() {
    return `<div class="photo"><img src="${escapeText(profile.photo)}" alt="${escapeText(tr(profile.name))}" width="1600" height="2133"></div>`;
  }

  function renderEmails() {
    const copyLabel = t('复制邮箱', 'Copy email');
    return `<div class="addresses">${profile.emails
      .map((mail) => {
        const safeMail = escapeText(mail);
        return `<div class="email-row"><a href="mailto:${safeMail}">${safeMail}</a><button type="button" data-copy="${safeMail}" aria-label="${copyLabel} ${safeMail}" title="${copyLabel}">${icon('copy', 17)}</button></div>`;
      })
      .join('')}</div>`;
  }

  function blogHref(slug = '') {
    const params = new URLSearchParams();
    if (slug) params.set('post', slug);
    if (!en) params.set('lang', 'zh');
    const qs = params.toString();
    return qs ? `blog.html?${qs}` : 'blog.html';
  }

  function renderHeader() {
    const navItems = [
      ['home', t('首页', 'Home')],
      ['about', t('关于我', 'About')],
      ['research', t('研究兴趣', 'Research')],
      ['blog', t('博客', 'Blog')],
      ['contact', t('联系我', 'Contact')]
    ];
    return `<header><div class="wrap bar">
      <a class="brand" href="#home">${logo}<span>${escapeText(profile.name[1])}</span></a>
      <nav id="nav" aria-label="${t('主导航', 'Main navigation')}">${navItems
        .map(([id, label]) => `<a href="#${id}">${label}</a>`)
        .join('')}</nav>
      <button type="button" class="lang" lang="${t('en', 'zh-CN')}" aria-label="${t('Switch to English', '切换到中文')}">${icon('globe', 17)}${t('EN', '中文')}</button>
      <button type="button" class="menu" aria-label="${t('导航菜单', 'Navigation menu')}" aria-expanded="false" aria-controls="nav">${icon('menu', 24)}</button>
    </div></header>`;
  }

  function renderHero() {
    const cvButton = profile.cv
      ? externalLink(profile.cv, icon('file', 18) + t('个人简历', 'CV'), 'cv-cta', t('查看个人简历 (PDF)', 'Curriculum Vitae (PDF)'))
      : '';
    return `<div class="hero wrap">
      <div class="intro">
        <h1>${escapeText(tr(profile.name))}</h1>
        <div class="other-name" lang="${t('en', 'zh-CN')}">${escapeText(profile.name[+!en])}</div>
        <div class="lead">
          <p>${renderIntro()}</p>
          <p>${renderStudy()}</p>
        </div>
        <div class="actions">
          <div class="cta-group">
            <a class="email-cta" href="mailto:${escapeText(profile.emails[0])}">${icon('mail', 19)}${t('给我发邮件', 'Email me')}</a>
            ${cvButton}
          </div>
          ${renderSocials(false)}
        </div>
      </div>
      <div class="diagram">
        <canvas id="gravity" width="1600" height="1300" role="img" aria-label="${t('引力弯曲网格艺术示意图', 'Artistic illustration of a curved grid around a gravitating body')}"></canvas>
      </div>
    </div>`;
  }

  function renderAbout() {
    const advisorLink = externalLink(tr(profile.advisorURL), escapeText(tr(profile.advisor)), 'inline-link');
    return `<section id="about" class="bio wrap">
      ${renderPhoto()}
      <div>
        <h2>${t('关于我', 'About me')}</h2>
        <p>${escapeText(tr(profile.aboutNote))}</p>
        <p>${escapeText(tr(profile.philosophy))}</p>
        <dl class="bio-facts">
          <div>
            <dt>${t('教育背景', 'Education')}</dt>
            <dd>${escapeText(tr(profile.education))}</dd>
          </div>
          <div>
            <dt>${t('指导教师', 'Advisor')}</dt>
            <dd>${advisorLink}</dd>
          </div>
        </dl>
      </div>
    </section>`;
  }

  function renderResearch() {
    return `<section class="research wrap" id="research">
      <h2>${t('研究兴趣', 'Research interests')}</h2>
      <p class="research-lead">${escapeText(tr(profile.interests))}</p>
      <div class="fields">${profile.researchAreas
        .map(
          (area, index) =>
            `<div class="field"><canvas data-figure="${index}" width="450" height="290" aria-hidden="true"></canvas><div class="field-text"><h3>${escapeText(tr(area.title))}</h3><small>${escapeText(area.title[+!en])}</small><p class="field-desc">${escapeText(tr(area.desc))}</p></div></div>`
        )
        .join('')}</div>
    </section>`;
  }

  function renderBlogPreview() {
    const hasPosts = typeof posts !== 'undefined' && posts.length > 0;
    const hasProjects = Array.isArray(profile.projects) && profile.projects.length > 0;
    if (!hasPosts && !hasProjects) return '';

    const recent = hasPosts ? posts.slice(0, 3) : [];
    const postsHtml = hasPosts
      ? `<ul class="preview-list">${recent
          .map((post) => {
            const langBadge =
              post.lang === 'zh' && en
                ? '<span class="preview-lang">中文</span>'
                : post.lang === 'en' && !en
                  ? '<span class="preview-lang">English</span>'
                  : '';
            return `<li class="preview-item">
              <a class="preview-card" href="${blogHref(post.slug)}">
                <time class="preview-date" datetime="${escapeText(post.date)}">${escapeText(post.date)}</time>
                <div class="preview-body">
                  <div class="preview-title-row">
                    <h3>${escapeText(tr(post.title))}</h3>
                    ${langBadge}
                  </div>
                  <p class="preview-summary">${escapeText(tr(post.summary))}</p>
                  <div class="preview-tags">${(post.tags || [])
                    .map((tag) => `<span>${escapeText(tr(tag))}</span>`)
                    .join('')}</div>
                </div>
              </a>
            </li>`;
          })
          .join('')}</ul>`
      : '';

    const projectsHtml = hasProjects
      ? `<div class="projects-block">
          <div class="sub-head">
            <h3>${t('开源笔记与研究草稿', 'Selected Notes & Repositories')}</h3>
            ${externalLink(profile.links.github, t('查看 GitHub ↗', 'GitHub profile ↗'), 'section-link')}
          </div>
          <ul class="project-list">${profile.projects
            .map(
              (item) => `<li class="project-item">
                <a class="project-card" href="${escapeText(item.url)}" target="_blank" rel="noopener noreferrer">
                  <div class="project-top">
                    <span class="project-name">${escapeText(item.name)}</span>
                    <span class="project-meta">${escapeText(tr(item.meta))}</span>
                    <span class="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p class="project-desc">${escapeText(tr(item.desc))}</p>
                </a>
              </li>`
            )
            .join('')}</ul>
        </div>`
      : '';

    return `<section class="blog-preview wrap" id="blog">
      <div class="section-head">
        <h2>${t('博客与笔记', 'Blog & Notes')}</h2>
        ${hasPosts ? `<a class="section-link" href="${blogHref()}">${t('全部博客文章 →', 'All blog posts →')}</a>` : ''}
      </div>
      ${postsHtml}
      ${projectsHtml}
    </section>`;
  }

  function renderContact() {
    const groupLabel = t('复制群号', 'Copy group number');
    const safeGroup = escapeText(profile.groupNumber);
    return `<section class="contact wrap" id="contact">
      <h2>${t('联系我', 'Contact')}</h2>
      <div class="contact-details">
        ${renderEmails()}
        <div class="email-row group-row">
          <span>${escapeText(tr(profile.group))}&nbsp;<span class="group-number">${safeGroup}</span></span>
          <button type="button" data-copy="${safeGroup}" data-group aria-label="${groupLabel} ${safeGroup}" title="${groupLabel}">${icon('copy', 17)}</button>
        </div>
        <div class="contact-socials">${renderSocials(true)}</div>
      </div>
    </section>`;
  }

  function copyValue(button) {
    const value = button.dataset.copy;
    const status = $('#status');

    function report(message) {
      status.textContent = message;
      status.classList.add('show');
      clearTimeout(status.timer);
      status.timer = setTimeout(() => status.classList.remove('show'), 2000);
    }

    function onSuccess() {
      button.innerHTML = icon('done', 17);
      report(button.hasAttribute('data-group') ? t('群号已复制', 'Group number copied') : t('邮箱已复制', 'Email copied'));
      clearTimeout(button.resetTimer);
      button.resetTimer = setTimeout(() => {
        button.innerHTML = icon('copy', 17);
      }, 1800);
    }

    function fallback() {
      const target = button.hasAttribute('data-group')
        ? button.previousElementSibling.lastElementChild
        : button.previousElementSibling;
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        if (document.execCommand('copy')) {
          selection.removeAllRanges();
          onSuccess();
          return;
        }
      } catch {
        // Ignore clipboard fallback error and leave text selected for manual copy.
      }
      report(t('已选中，请手动复制', 'Selected. Copy to continue.'));
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).then(onSuccess, fallback);
    } else {
      fallback();
    }
  }

  function syncQueryString() {
    const url = new URL(location.href);
    if (!en) {
      url.searchParams.set('lang', 'zh');
    } else {
      url.searchParams.delete('lang');
    }
    try {
      history.replaceState(null, '', url);
    } catch {
      // Ignore history errors on restricted origins (e.g., file://).
    }
  }

  function setMenuOpen(open) {
    const header = $('header');
    const menuButton = $('.menu');
    if (!header || !menuButton) return;
    header.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.innerHTML = icon(open ? 'close' : 'menu', 24);
  }

  function updateActiveNav() {
    const navLinks = all('nav a');
    if (!navLinks.length) return;

    let current = navLinks[0];
    if (window.scrollY > 35) {
      const passed = navLinks
        .filter((link) => {
          const target = $(link.hash);
          return target && target.getBoundingClientRect().top <= window.innerHeight * 0.42;
        })
        .sort((a, b) => $(b.hash).getBoundingClientRect().top - $(a.hash).getBoundingClientRect().top);

      current = passed[0] || current;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) {
        current = navLinks[navLinks.length - 1];
      }
    }

    navLinks.forEach((link) => {
      if (link === current) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function render() {
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    document.title = `${tr(profile.name)} · ${tr(profile.university)}`;

    $('#app').innerHTML = `
      <div id="home">
        <div class="cover">${renderHeader()}${renderHero()}</div>
        <main>${renderAbout()}${renderResearch()}${renderBlogPreview()}${renderContact()}</main>
        <footer class="wrap">
          <span>© ${escapeText(profile.name[1])}</span>
          <a href="#home">${t('回到顶部', 'Back to top')}</a>
        </footer>
      </div>
      <div id="status" role="status"></div>
    `;

    const gravityCanvas = $('#gravity');
    if (gravityCanvas) drawGravity(gravityCanvas);
    all('[data-figure]').forEach((canvas) => drawField(canvas, +canvas.dataset.figure));

    $('.lang').onclick = () => {
      en = !en;
      syncQueryString();
      render();
      $('.lang').focus({ preventScroll: true });
    };

    $('.menu').onclick = () => setMenuOpen(!$('header').classList.contains('open'));
    all('nav a, .brand').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
    all('[data-copy]').forEach((button) => {
      button.onclick = () => copyValue(button);
    });

    updateActiveNav();
  }

  render();

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && $('header.open')) {
      setMenuOpen(false);
      $('.menu').focus();
    }
  });

  document.addEventListener('click', (event) => {
    if ($('header.open') && !event.composedPath().includes($('header'))) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('resize', updateActiveNav);

  if (['#home', '#about', '#research', '#blog', '#contact'].includes(location.hash)) {
    const target = $(location.hash);
    if (target) target.scrollIntoView();
  }
})();
