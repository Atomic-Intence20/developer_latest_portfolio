/* Render Technical Writing & Insights cards from window.PortfolioArticles. */
(function (App, articles) {
  'use strict';

  if (!App || !Array.isArray(articles)) return;

  const { $ } = App;
  const grid = $('#articlesGrid');

  if (!grid) return;

  if (grid.childElementCount) {
    grid.querySelectorAll('.article-cover img').forEach((img) => {
      const coverWrap = img.closest('.article-cover');
      if (!coverWrap) return;

      const showFallback = () => {
        img.remove();
        coverWrap.classList.add('article-cover--fallback');
      };

      img.addEventListener('error', showFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) showFallback();
    });
    return;
  }

  const createEl = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  const fragment = document.createDocumentFragment();

  articles.forEach((article, index) => {
    const isFeatured = Boolean(article.featured) || index === 0;
    const card = createEl('article', `article-card${isFeatured ? ' article-card--featured' : ''} reveal in`);

    const coverWrap = createEl('a', 'article-cover');
    coverWrap.href = article.url;
    coverWrap.target = '_blank';
    coverWrap.rel = 'noopener noreferrer';
    coverWrap.setAttribute('aria-label', `Read ${article.title} on LinkedIn`);

    if (article.cover) {
      const img = document.createElement('img');
      img.src = article.cover;
      img.alt = article.title;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', () => {
        img.remove();
        coverWrap.classList.add('article-cover--fallback');
      });
      coverWrap.appendChild(img);
    } else {
      coverWrap.classList.add('article-cover--fallback');
    }

    const body = createEl('div', 'article-body');

    const meta = createEl('div', 'article-meta');
    if (isFeatured) {
      meta.appendChild(createEl('span', 'article-badge article-badge--featured', 'Featured'));
    }
    if (article.status && article.status !== 'Published') {
      meta.appendChild(createEl('span', 'article-badge article-badge--pending', article.status));
    }
    if (article.date) {
      const time = createEl('time', 'article-date', article.date);
      meta.appendChild(time);
    }
    if (meta.childNodes.length) body.appendChild(meta);

    const title = createEl('h3', 'article-title');
    const titleLink = createEl('a', '', article.title);
    titleLink.href = article.url;
    titleLink.target = '_blank';
    titleLink.rel = 'noopener noreferrer';
    title.appendChild(titleLink);
    body.appendChild(title);

    if (article.description) {
      body.appendChild(createEl('p', 'article-desc', article.description));
    }

    if (Array.isArray(article.topics) && article.topics.length) {
      const tags = createEl('ul', 'article-tags');
      article.topics.forEach((topic) => {
        tags.appendChild(createEl('li', '', topic));
      });
      body.appendChild(tags);
    }

    const footer = createEl('div', 'article-foot');
    const readLink = createEl('a', 'article-read', 'Read Article ↗');
    readLink.href = article.url;
    readLink.target = '_blank';
    readLink.rel = 'noopener noreferrer';
    footer.appendChild(readLink);
    body.appendChild(footer);

    card.appendChild(coverWrap);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
})(window.Portfolio, window.PortfolioArticles);
