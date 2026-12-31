function trimToWord(text, maxLen = 158) {
  if (!text) return '';
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:!?-]+$/, '')}...`;
}

export function setPageSeo({ title, description }) {
  const desc = trimToWord(description);
  if (title) {
    document.title = title;
  }
  const updateMeta = (selector, attr, value) => {
    if (!value) return;
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, value);
    }
  };
  updateMeta('meta[name="description"]', 'content', desc);
  updateMeta('meta[property="og:title"]', 'content', title);
  updateMeta('meta[property="og:description"]', 'content', desc);
  updateMeta('meta[name="twitter:title"]', 'content', title);
  updateMeta('meta[name="twitter:description"]', 'content', desc);
}
