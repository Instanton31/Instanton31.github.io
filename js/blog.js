'use strict';

(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];

  const query = new URLSearchParams(location.search);
  let en = query.get('lang') !== 'zh';
  let activeSlug = query.get('post') || '';
  let activeTag = '';

  const t = (zh, eng) => (en ? eng : zh);
  const tr = (pair) => (Array.isArray(pair) ? pair[+en] : pair);
  const escapeText = (str) =>
    String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  const postCache = new Map();

  const lineIcons = {
    globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
    menu: '<path d="M2 7h20M2 16h20"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    arrowLeft: '<path d="M19 12H5m6-7-7 7 7 7"/>'
  };

  const icon = (name, size = 20) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lineIcons[name]}</svg>`;

  const logo = `<svg class="logo" aria-hidden="true" viewBox="0 0 64 54"><g fill="none" stroke="currentColor" transform="rotate(-24 32 27)"><path stroke-width="2.5" d="M16.8 28a15.25 15.25 0 1 1 30.4 0M19.2 35a15.25 15.25 0 0 0 25.6 0"/><path stroke-width="2.3" d="M14 22C-1 24-4 31 32 31s33-7 18-9"/><path d="M21 23a11.7 11.7 0 0 1 22 0"/></g><circle cx="49" cy="7" r="3.35" fill="var(--accent)"/></svg>`;

  function langQuery(prefix = '?') {
    return en ? '' : `${prefix}lang=zh`;
  }

  function homeHref(hash = '') {
    return `index.html${langQuery('?')}${hash}`;
  }

  function postHref(slug) {
    const params = new URLSearchParams();
    if (slug) params.set('post', slug);
    if (!en) params.set('lang', 'zh');
    const qs = params.toString();
    return qs ? `blog.html?${qs}` : 'blog.html';
  }

  function postLangBadge(langCode) {
    if (langCode === 'zh' && en) return `<span class="post-lang-badge">中文</span>`;
    if (langCode === 'en' && !en) return `<span class="post-lang-badge">English</span>`;
    return '';
  }

  function estimateReadingTime(markdown) {
    const plain = markdown
      .replace(/\$\$[\s\S]*?\$\$/g, ' ')
      .replace(/\$[^$\n]+\$/g, ' ')
      .replace(/[#>*_`[\]()-]/g, ' ');
    const cjkChars = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
    const latinWords = (plain.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
    const mathBlocks = (markdown.match(/\$\$[\s\S]*?\$\$/g) || []).length;
    const minutes = Math.max(1, Math.round(cjkChars / 320 + latinWords / 200 + mathBlocks * 0.25));
    return t(`约 ${minutes} 分钟阅读`, `~${minutes} min read`);
  }

  /* ------------------------------------------------------------------
   * Markdown + LaTeX Math + Footnotes Renderer
   * Protects code blocks, footnotes, and LaTeX math BEFORE Marked runs
   * so underscores, backslashes, and asterisks inside formulas survive.
   * ------------------------------------------------------------------ */

  function renderTex(tex, displayMode) {
    const cleaned = tex.trim();
    if (typeof katex !== 'undefined') {
      try {
        return katex.renderToString(cleaned, {
          displayMode,
          throwOnError: false,
          strict: 'ignore',
          trust: false,
          macros: {
            '\\relbar': '\\mathrel{-}'
          }
        });
      } catch {
        // Fallback below if KaTeX throws unexpectedly.
      }
    }
    return `<span class="math-error">${escapeText(cleaned)}</span>`;
  }

  function renderInlineWithMath(rawText) {
    const codeTokens = [];
    let text = rawText.replace(/`([^`\n]+)`/g, (match) => {
      const idx = codeTokens.push(match) - 1;
      return `@@ICODE_${idx}@@`;
    });

    const mathTokens = [];
    text = text.replace(/(?<!\\)\$(?!\$)((?:\\.|[^$\\\n])+?)(?<!\\)\$/g, (_, tex) => {
      const idx = mathTokens.push(tex) - 1;
      return `@@IMATH_${idx}@@`;
    });

    text = text.replace(/@@ICODE_(\d+)@@/g, (_, idx) => codeTokens[+idx]);

    let html = typeof marked !== 'undefined' ? marked.parseInline(text) : escapeText(text);
    html = html.replace(/@@IMATH_(\d+)@@/g, (_, idx) => renderTex(mathTokens[+idx], false));
    return html;
  }

  function renderMarkdownDocument(rawMarkdown) {
    // Strip UTF-8 BOM, normalize CRLF, and strip optional YAML frontmatter
    let src = rawMarkdown
      .replace(/^\uFEFF/, '')
      .replace(/\r\n/g, '\n')
      .replace(/^---\n[\s\S]*?\n---\n+/, '');

    // Strip a leading single H1 title because the manuscript header already displays it
    const leadingH1 = src.match(/^\s*#\s+(.+?)\s*\n+/);
    const extractedH1 = leadingH1 ? leadingH1[1].trim() : '';
    if (leadingH1) {
      src = src.slice(leadingH1[0].length);
    }

    // 1. Protect fenced code blocks and inline code from math/footnote extraction
    const codeTokens = [];
    src = src.replace(/```[\s\S]*?```/g, (match) => {
      const idx = codeTokens.push(match) - 1;
      return `@@CODEBLOCK_${idx}@@`;
    });
    src = src.replace(/`[^`\n]+`/g, (match) => {
      const idx = codeTokens.push(match) - 1;
      return `@@INLINECODE_${idx}@@`;
    });

    // 2. Extract Markdown footnote definitions: [^id]: text (including indented continuation lines)
    const footnoteDefs = new Map();
    src = src.replace(
      /^\[\^([^\]]+)\]:[ \t]*([\s\S]*?)(?=\n{2,}(?![ \t])|\n\[\^[^\]]+\]:|\s*$)/gm,
      (_, id, body) => {
        footnoteDefs.set(id.trim(), body.replace(/\n[ \t]{2,}/g, '\n').trim());
        return '';
      }
    );

    // 3. Protect display math ($$...$$ and \[...\]) and inline math ($...$ and \(...\))
    const mathTokens = [];
    const storeMath = (tex, display) => {
      const idx = mathTokens.push({ tex, display }) - 1;
      return display ? `@@MATH_D_${idx}@@` : `@@MATH_I_${idx}@@`;
    };

    src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => storeMath(tex, true));
    src = src.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => storeMath(tex, true));
    src = src.replace(/(?<!\\)\$(?!\$)((?:\\.|[^$\\\n])+?)(?<!\\)\$/g, (_, tex) => storeMath(tex, false));
    src = src.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => storeMath(tex, false));

    // 4. Replace inline footnote references [^id] with placeholders
    const usedFootnotes = [];
    const footnoteIndex = new Map();
    src = src.replace(/\[\^([^\]]+)\]/g, (match, rawId) => {
      const id = rawId.trim();
      if (!footnoteDefs.has(id)) return match;
      let num = footnoteIndex.get(id);
      if (!num) {
        num = usedFootnotes.length + 1;
        footnoteIndex.set(id, num);
        usedFootnotes.push({ num, id, body: footnoteDefs.get(id) });
      }
      return `@@FNREF_${num}@@`;
    });

    // 5. Restore code tokens so Marked renders them natively
    src = src.replace(/@@(?:CODEBLOCK|INLINECODE)_(\d+)@@/g, (_, idx) => codeTokens[+idx]);

    // 6. Render Markdown via Marked
    let html =
      typeof marked !== 'undefined'
        ? marked.parse(src, { gfm: true, breaks: false })
        : `<pre>${escapeText(src)}</pre>`;

    // 7. Restore display math (unwrapping standalone <p>@@MATH_D_n@@</p>) and inline math
    html = html.replace(/<p>\s*@@MATH_D_(\d+)@@\s*<\/p>/g, (_, idx) => {
      return `<div class="math-display">${renderTex(mathTokens[+idx].tex, true)}</div>`;
    });
    html = html.replace(/@@MATH_D_(\d+)@@/g, (_, idx) => {
      return `<div class="math-display">${renderTex(mathTokens[+idx].tex, true)}</div>`;
    });
    html = html.replace(/@@MATH_I_(\d+)@@/g, (_, idx) => {
      return renderTex(mathTokens[+idx].tex, false);
    });

    // 8. Restore footnote reference superscripts
    html = html.replace(/@@FNREF_(\d+)@@/g, (_, num) => {
      const label = t(`查看脚注 ${num}`, `Jump to footnote ${num}`);
      return `<sup class="fn-ref" id="fnref-${num}"><a href="#fn-${num}" aria-label="${label}">[${num}]</a></sup>`;
    });

    // 9. Append rendered footnotes section if any footnotes were referenced
    if (usedFootnotes.length) {
      const itemsHtml = usedFootnotes
        .map(
          ({ num, body }) =>
            `<li id="fn-${num}">${renderInlineWithMath(body)}<a class="fn-back" href="#fnref-${num}" aria-label="${t('返回正文', 'Back to text')}" title="${t('返回正文', 'Back to text')}">↩</a></li>`
        )
        .join('');
      html += `<section class="footnotes" aria-label="${t('脚注', 'Footnotes')}"><div class="footnotes-title">${t('脚注', 'Footnotes')}</div><ol>${itemsHtml}</ol></section>`;
    }

    return { html, extractedH1 };
  }

  function enhanceProseAndBuildToc(proseEl) {
    // Add subtle classes for theorem/definition headings, figure captions, and QED markers
    proseEl.querySelectorAll(':scope > p').forEach((p) => {
      const trimmed = p.textContent.trim();
      if (trimmed === '□' || trimmed === '∎') {
        p.classList.add('qed-line');
        return;
      }
      if (
        p.children.length === 1 &&
        p.firstElementChild.tagName === 'EM' &&
        /^(图|Figure|Fig\.)\s*[:：]/i.test(trimmed) &&
        p.previousElementSibling?.querySelector('img')
      ) {
        p.classList.add('fig-caption');
        return;
      }
      if (
        p.children.length === 1 &&
        p.firstElementChild.tagName === 'STRONG' &&
        p.firstElementChild.textContent.trim() === trimmed &&
        /^(定义|定理|命题|引理|推论|例|注|证明|Definition|Theorem|Proposition|Lemma|Corollary|Remark|Example|Claim|Proof)/i.test(
          trimmed
        )
      ) {
        p.classList.add('thm-heading');
      }
    });

    // Ensure external links inside articles open cleanly in new tabs
    proseEl.querySelectorAll('a[href^="http"]').forEach((link) => {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });

    // Collect h2 & h3 headings and assign stable IDs for the Table of Contents
    const toc = [];
    const headings = [...proseEl.querySelectorAll('h2, h3')];
    headings.forEach((heading, index) => {
      const id = `sec-${index + 1}`;
      heading.id = id;
      const clone = heading.cloneNode(true);
      clone.querySelectorAll('a').forEach((a) => a.replaceWith(...a.childNodes));
      toc.push({
        id,
        level: heading.tagName.toLowerCase(),
        html: clone.innerHTML.trim()
      });
    });

    return toc;
  }

  function renderHeader() {
    const navItems = [
      [homeHref('#home'), t('首页', 'Home'), false],
      [homeHref('#about'), t('关于我', 'About'), false],
      [homeHref('#research'), t('研究兴趣', 'Research'), false],
      [postHref(''), t('博客', 'Blog'), true],
      [homeHref('#contact'), t('联系我', 'Contact'), false]
    ];

    return `<header><div class="wrap bar">
      <a class="brand" href="${homeHref('')}">${logo}<span>${escapeText(profile.name[1])}</span></a>
      <nav id="nav" aria-label="${t('主导航', 'Main navigation')}">${navItems
        .map(([href, label, isCurrent]) => `<a href="${href}"${isCurrent ? ' aria-current="page"' : ''}>${label}</a>`)
        .join('')}</nav>
      <button type="button" class="lang" lang="${t('en', 'zh-CN')}" aria-label="${t('Switch to English', '切换到中文')}">${icon('globe', 17)}${t('EN', '中文')}</button>
      <button type="button" class="menu" aria-label="${t('导航菜单', 'Navigation menu')}" aria-expanded="false" aria-controls="nav">${icon('menu', 24)}</button>
    </div></header>`;
  }

  function renderFooter() {
    return `<footer class="wrap">
      <span>© ${escapeText(profile.name[1])}</span>
      <a href="#top">${t('回到顶部', 'Back to top')}</a>
    </footer>`;
  }

  function renderArchive() {
    const allTagPairs = [];
    const seenTags = new Set();
    posts.forEach((post) => {
      (post.tags || []).forEach((tagPair) => {
        const key = tagPair[1] || tagPair[0];
        if (!seenTags.has(key)) {
          seenTags.add(key);
          allTagPairs.push({ key, pair: tagPair });
        }
      });
    });

    const filtered = activeTag
      ? posts.filter((post) => (post.tags || []).some((pair) => (pair[1] || pair[0]) === activeTag))
      : posts;

    const tagBarHtml =
      allTagPairs.length > 1
        ? `<div class="tag-bar" role="group" aria-label="${t('按标签筛选', 'Filter by topic')}">
            <button type="button" class="tag-chip" data-tag="" aria-pressed="${activeTag === ''}">${t('全部', 'All')}</button>
            ${allTagPairs
              .map(
                ({ key, pair }) =>
                  `<button type="button" class="tag-chip" data-tag="${escapeText(key)}" aria-pressed="${activeTag === key}">${escapeText(tr(pair))}</button>`
              )
              .join('')}
          </div>`
        : '';

    const listHtml = filtered.length
      ? `<ul class="post-list">${filtered
          .map(
            (post) => `<li class="post-item">
              <a class="post-card" href="${postHref(post.slug)}">
                <time class="post-date" datetime="${escapeText(post.date)}">${escapeText(post.date)}</time>
                <div class="post-body">
                  <div class="post-title-row">
                    <h2 class="post-title">${escapeText(tr(post.title))}</h2>
                    ${postLangBadge(post.lang)}
                  </div>
                  <p class="post-summary">${escapeText(tr(post.summary))}</p>
                  <div class="post-meta-row">
                    <div class="post-tags">${(post.tags || [])
                      .map((tag) => `<span class="post-tag">${escapeText(tr(tag))}</span>`)
                      .join('')}</div>
                    <span class="post-read-more">${t('阅读全文 →', 'Read note →')}</span>
                  </div>
                </div>
              </a>
            </li>`
          )
          .join('')}</ul>`
      : `<p class="blog-empty">${t('暂无匹配的文章。', 'No matching notes found.')}</p>`;

    return `<main class="blog-main wrap blog-archive">
      <section class="blog-head">
        <h1>${t('学术博客', 'Academic Blog')}</h1>
        <p class="blog-subtitle">${t(
          '数学物理、微分几何与理论物理相关的学习笔记与随笔。',
          'Study notes and essays on mathematical physics, differential geometry, and theoretical physics.'
        )}</p>
        ${tagBarHtml}
      </section>
      <section aria-label="${t('文章列表', 'Articles')}">
        ${listHtml}
      </section>
    </main>`;
  }

  function renderArticleShell(post) {
    const showOrigTitle = (en && post.lang === 'zh') || (!en && post.lang === 'en');
    const origTitle = showOrigTitle ? post.title[post.lang === 'zh' ? 0 : 1] : '';

    return `<main class="blog-main">
      <div class="article-stage" id="article-stage">
        <aside class="toc-desktop" id="toc-desktop" aria-label="${t('文章目录', 'Table of contents')}" hidden>
          <div class="toc-title">${t('目录', 'Contents')}</div>
          <ol class="toc-list" id="toc-desktop-list"></ol>
        </aside>
        <article class="article-column">
          <a class="article-back" href="${postHref('')}">${icon('arrowLeft', 16)}<span>${t('返回博客列表', 'Back to Blog')}</span></a>
          <header class="article-header">
            <div class="article-meta">
              <time datetime="${escapeText(post.date)}">${escapeText(post.date)}</time>
              <span class="meta-sep">·</span>
              <span id="reading-time">${t('加载中…', 'Loading…')}</span>
              ${postLangBadge(post.lang)}
            </div>
            <h1>${escapeText(tr(post.title))}</h1>
            ${origTitle ? `<div class="article-orig-title" lang="${post.lang === 'zh' ? 'zh-CN' : 'en'}">${escapeText(origTitle)}</div>` : ''}
            <div class="post-tags">${(post.tags || [])
              .map((tag) => `<span class="post-tag">${escapeText(tr(tag))}</span>`)
              .join('')}</div>
          </header>
          <details class="toc-inline" id="toc-inline" hidden>
            <summary><span>${t('文章目录', 'Contents')}</span><span class="toc-count" id="toc-count"></span></summary>
            <ol class="toc-list" id="toc-inline-list"></ol>
          </details>
          <div class="prose" id="prose">
            <p class="article-status">${t('正在加载文章内容…', 'Loading article…')}</p>
          </div>
          <nav class="article-nav" aria-label="${t('文章导航', 'Article navigation')}">
            <a href="${postHref('')}">← ${t('全部博客文章', 'All blog posts')}</a>
            <a href="${homeHref('')}">${t('返回个人主页', 'Back to homepage')} →</a>
          </nav>
        </article>
        <div class="article-gutter" aria-hidden="true"></div>
      </div>
    </main>`;
  }

  function renderNotFound() {
    return `<main class="blog-main wrap blog-archive">
      <a class="article-back" href="${postHref('')}">${icon('arrowLeft', 16)}<span>${t('返回博客列表', 'Back to Blog')}</span></a>
      <p class="article-status">${t('未找到该文章，请返回博客列表查看全部内容。', 'Article not found. Return to the blog list to browse available notes.')}</p>
    </main>`;
  }

  let scrollSpyHandler = null;

  function setupTocScrollSpy(toc) {
    if (scrollSpyHandler) {
      window.removeEventListener('scroll', scrollSpyHandler);
      scrollSpyHandler = null;
    }
    if (!toc.length) return;

    const links = all('#toc-desktop-list a');
    if (!links.length) return;

    const update = () => {
      let currentId = toc[0].id;
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 120) {
          currentId = item.id;
        }
      }
      links.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    };

    scrollSpyHandler = update;
    window.addEventListener('scroll', scrollSpyHandler, { passive: true });
    update();
  }

  async function loadPostMarkdown(post) {
    if (postCache.has(post.slug)) return postCache.get(post.slug);
    const response = await fetch(post.file);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();
    postCache.set(post.slug, markdown);
    return markdown;
  }

  async function populateArticle(post) {
    const proseEl = $('#prose');
    if (!proseEl) return;

    try {
      const markdown = await loadPostMarkdown(post);
      // Abort if user navigated away while fetching
      if (activeSlug !== post.slug) return;

      const readingTimeEl = $('#reading-time');
      if (readingTimeEl) readingTimeEl.textContent = estimateReadingTime(markdown);

      const { html } = renderMarkdownDocument(markdown);
      proseEl.innerHTML = html;

      const toc = enhanceProseAndBuildToc(proseEl);
      const desktopToc = $('#toc-desktop');
      const inlineToc = $('#toc-inline');

      if (toc.length) {
        const tocItemsHtml = toc
          .map(
            (item) =>
              `<li class="toc-item-${item.level}"><a href="#${item.id}">${item.html}</a></li>`
          )
          .join('');
        $('#toc-desktop-list').innerHTML = tocItemsHtml;
        $('#toc-inline-list').innerHTML = tocItemsHtml;
        const countEl = $('#toc-count');
        if (countEl) countEl.textContent = t(`${toc.length} 节`, `${toc.length} sections`);
        desktopToc.hidden = false;
        inlineToc.hidden = false;

        all('#toc-inline-list a').forEach((link) => {
          link.addEventListener('click', () => {
            inlineToc.open = false;
          });
        });

        setupTocScrollSpy(toc);
      }

      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      }
    } catch {
      if (activeSlug !== post.slug) return;
      proseEl.innerHTML = `<p class="article-status">${t(
        '文章加载失败。如在本地预览，请通过本地静态服务器（例如 python -m http.server）访问，而非直接双击 HTML 文件。',
        'Failed to load the article. When previewing locally, please serve the site over HTTP (e.g., python -m http.server) rather than opening the HTML file directly.'
      )}</p>`;
    }
  }

  function syncUrl() {
    const url = new URL(location.href);
    if (activeSlug) {
      url.searchParams.set('post', activeSlug);
    } else {
      url.searchParams.delete('post');
    }
    if (!en) {
      url.searchParams.set('lang', 'zh');
    } else {
      url.searchParams.delete('lang');
    }
    try {
      history.replaceState(null, '', url);
    } catch {
      // Ignore restricted origin errors.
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

  function render() {
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    const post = activeSlug ? posts.find((item) => item.slug === activeSlug) : null;

    if (post) {
      document.title = `${tr(post.title)} · ${tr(profile.name)}`;
    } else {
      document.title = `${t('学术博客', 'Blog')} · ${tr(profile.name)}`;
    }

    const bodyHtml = activeSlug
      ? post
        ? renderArticleShell(post)
        : renderNotFound()
      : renderArchive();

    $('#app').innerHTML = `<div id="top">${renderHeader()}${bodyHtml}${renderFooter()}</div>`;

    $('.lang').onclick = () => {
      en = !en;
      syncUrl();
      render();
      $('.lang').focus({ preventScroll: true });
    };

    $('.menu').onclick = () => setMenuOpen(!$('header').classList.contains('open'));
    all('nav a, .brand').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

    all('.tag-chip').forEach((button) => {
      button.onclick = () => {
        activeTag = button.dataset.tag || '';
        render();
      };
    });

    if (post) {
      populateArticle(post);
    } else if (scrollSpyHandler) {
      window.removeEventListener('scroll', scrollSpyHandler);
      scrollSpyHandler = null;
    }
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
})();
