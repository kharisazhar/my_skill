import { apiFetch } from './client'

// GET /api/contents?q=&category=&type= -> { count, items: [Content] }
export function listContents({ q, category, type } = {}) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  // "Semua" is a UI-only pseudo-category; do not send it to the API.
  if (category && category !== 'Semua') params.set('category', category)
  if (type) params.set('type', type)

  const qs = params.toString()
  return apiFetch(`/api/contents${qs ? `?${qs}` : ''}`)
}

// GET /api/contents/categories -> { categories: [...] }
export function getCategories() {
  return apiFetch('/api/contents/categories')
}

// GET /api/contents/:idOrSlug -> { item: Content }
export function getContent(idOrSlug) {
  return apiFetch(`/api/contents/${encodeURIComponent(idOrSlug)}`)
}
