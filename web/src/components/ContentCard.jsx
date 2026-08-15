import { useState } from 'react'
import { Link } from 'react-router-dom'
import CategoryTag from './CategoryTag'
import { WrenchIcon, PlayIcon, BookmarkIcon } from './icons'
import { gradientFor } from '../lib/thumb'
import { toggleBookmark } from '../api/bookmarks'
import { useAuth } from '../context/AuthContext'

// Meta line: "Author · N mnt baca" (article) or "Author · Video mm:ss" (video).
function metaLine(content) {
  const author = content.author || 'Anonim'
  if (content.type === 'video') {
    const dur = content.durationLabel ? `Video ${content.durationLabel}` : 'Video'
    return `${author} · ${dur}`
  }
  const mins = content.readMinutes ? `${content.readMinutes} mnt baca` : 'Artikel'
  return `${author} · ${mins}`
}

/**
 * Renders a single Content as a card.
 * Props:
 *  - content: Content
 *  - initialBookmarked: whether it's currently bookmarked (defaults from user)
 *  - onToggle(content, bookmarked): optional callback after a successful toggle
 */
export default function ContentCard({ content, initialBookmarked, onToggle }) {
  const { user, setBookmarks } = useAuth()
  const derived =
    initialBookmarked !== undefined
      ? initialBookmarked
      : Boolean(user?.bookmarks?.includes(content._id))

  const [bookmarked, setBookmarked] = useState(derived)
  const [busy, setBusy] = useState(false)

  const isVideo = content.type === 'video'

  async function handleToggle(e) {
    e.preventDefault()
    e.stopPropagation()
    if (busy) return
    setBusy(true)
    // Optimistic flip; revert on failure.
    const next = !bookmarked
    setBookmarked(next)
    try {
      const res = await toggleBookmark(content._id)
      const serverState =
        typeof res?.bookmarked === 'boolean' ? res.bookmarked : next
      setBookmarked(serverState)
      if (Array.isArray(res?.bookmarks)) setBookmarks(res.bookmarks)
      onToggle?.(content, serverState)
    } catch {
      setBookmarked(!next)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Link to={`/detail/${content.slug}`} className="ccard">
      <div
        className="ccard__thumb"
        style={{ background: gradientFor(content.thumbnailGradient) }}
      >
        {isVideo ? (
          <span className="ccard__play">
            <PlayIcon size={22} />
          </span>
        ) : (
          <span className="ccard__glyph">
            <WrenchIcon size={44} />
          </span>
        )}

        {isVideo && content.durationLabel && (
          <span className="ccard__duration">{content.durationLabel}</span>
        )}

        <button
          type="button"
          className={`ccard__bookmark ${bookmarked ? 'is-on' : ''}`}
          onClick={handleToggle}
          disabled={busy}
          aria-pressed={bookmarked}
          aria-label={bookmarked ? 'Hapus dari bookmark' : 'Simpan ke bookmark'}
          title={bookmarked ? 'Tersimpan' : 'Simpan'}
        >
          <BookmarkIcon size={18} filled={bookmarked} />
        </button>
      </div>

      <div className="ccard__body">
        <CategoryTag category={content.category} />
        <h3 className="ccard__title">{content.title}</h3>
        {content.excerpt && <p className="ccard__excerpt">{content.excerpt}</p>}
        <span className="ccard__meta">{metaLine(content)}</span>
      </div>
    </Link>
  )
}
