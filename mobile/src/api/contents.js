import { apiFetch } from './client';

// GET /api/contents?q=&category=&type= (auth) -> { count, items:[Content] }
export function listContents({ q, category, type } = {}) {
  const params = new URLSearchParams();
  if (q) params.append('q', q);
  // "Semua" means "All" — don't send it as a filter.
  if (category && category !== 'Semua') params.append('category', category);
  if (type) params.append('type', type);
  const qs = params.toString();
  return apiFetch(`/api/contents${qs ? `?${qs}` : ''}`, { method: 'GET' });
}

// GET /api/contents/categories (auth) -> { categories:[...] }
export function getCategories() {
  return apiFetch('/api/contents/categories', { method: 'GET' });
}

// GET /api/contents/:idOrSlug (auth) -> { item: Content }
export function getContent(idOrSlug) {
  return apiFetch(`/api/contents/${encodeURIComponent(idOrSlug)}`, { method: 'GET' });
}

export default { listContents, getCategories, getContent };
