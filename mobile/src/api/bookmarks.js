import { apiFetch } from './client';

// GET /api/bookmarks (auth) -> { count, items:[Content] }
export function listBookmarks() {
  return apiFetch('/api/bookmarks', { method: 'GET' });
}

// POST /api/bookmarks/:contentId/toggle (auth) -> { bookmarked, bookmarks:[id], message }
export function toggleBookmark(contentId) {
  return apiFetch(`/api/bookmarks/${encodeURIComponent(contentId)}/toggle`, {
    method: 'POST',
  });
}

export default { listBookmarks, toggleBookmark };
