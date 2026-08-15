import { apiFetch } from './client'

// GET /api/bookmarks -> { count, items: [Content] }
export function listBookmarks() {
  return apiFetch('/api/bookmarks')
}

// POST /api/bookmarks/:contentId/toggle -> { bookmarked, bookmarks:[id], message }
export function toggleBookmark(contentId) {
  return apiFetch(`/api/bookmarks/${encodeURIComponent(contentId)}/toggle`, {
    method: 'POST',
  })
}
