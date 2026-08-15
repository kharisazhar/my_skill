import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getContent } from '../api/contents'
import { toggleBookmark } from '../api/bookmarks'
import { useAuth } from '../context/AuthContext'
import { gradientFor } from '../lib/thumb'
import CategoryTag from '../components/CategoryTag'
import Button from '../components/Button'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import { WrenchIcon, PlayIcon, BookmarkIcon } from '../components/icons'

function metaLine(content) {
  const author = content.author || 'Anonim'
  if (content.type === 'video') {
    return `${author} · ${content.durationLabel ? `Video ${content.durationLabel}` : 'Video'}`
  }
  return `${author} · ${content.readMinutes ? `${content.readMinutes} mnt baca` : 'Artikel'}`
}

export default function Detail() {
  const { slug } = useParams()
  const { user, setBookmarks } = useAuth()

  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [bookmarked, setBookmarked] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    getContent(slug)
      .then((data) => {
        if (!active) return
        const item = data?.item || null
        setContent(item)
        setBookmarked(Boolean(item && user?.bookmarks?.includes(item._id)))
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Gagal memuat konten.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
    // Re-run when slug changes; user bookmarks are read at fetch time only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  async function handleToggle() {
    if (!content || busy) return
    setBusy(true)
    const next = !bookmarked
    setBookmarked(next)
    try {
      const res = await toggleBookmark(content._id)
      const serverState =
        typeof res?.bookmarked === 'boolean' ? res.bookmarked : next
      setBookmarked(serverState)
      if (Array.isArray(res?.bookmarks)) setBookmarks(res.bookmarks)
    } catch {
      setBookmarked(!next)
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <div className="container page">
        <Loader full label="Memuat konten…" />
      </div>
    )
  }

  if (error || !content) {
    return (
      <div className="container page stack stack-5">
        <Link to="/" className="back-link">
          <BackArrow /> Kembali ke Beranda
        </Link>
        <EmptyState
          title="Konten tidak tersedia"
          message={error || 'Konten yang kamu cari tidak ditemukan.'}
          action={
            <Link to="/">
              <Button variant="secondary">Ke Beranda</Button>
            </Link>
          }
        />
      </div>
    )
  }

  const isVideo = content.type === 'video'

  return (
    <div className="container page stack stack-5">
      <Link to="/" className="back-link">
        <BackArrow /> Kembali ke Beranda
      </Link>

      {isVideo && content.youtubeId ? (
        <div className="detail-video">
          <iframe
            src={`https://www.youtube.com/embed/${content.youtubeId}`}
            title={content.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      ) : (
        <div
          className="detail-hero"
          style={{ background: gradientFor(content.thumbnailGradient) }}
        >
          {isVideo ? <PlayIcon size={54} /> : <WrenchIcon size={72} />}
        </div>
      )}

      <div className="stack stack-3">
        <CategoryTag category={content.category} />
        <h1 className="detail-title">{content.title}</h1>
        <p className="detail-meta">{metaLine(content)}</p>
      </div>

      <div>
        <Button
          variant={bookmarked ? 'secondary' : 'primary'}
          onClick={handleToggle}
          disabled={busy}
        >
          <BookmarkIcon size={16} filled={bookmarked} />
          {bookmarked ? 'Tersimpan' : 'Simpan'}
        </Button>
      </div>

      <hr className="divider" />

      {content.excerpt && (
        <p className="text-2" style={{ fontSize: '1.05rem', fontWeight: 500 }}>
          {content.excerpt}
        </p>
      )}

      {!isVideo && content.body && (
        <div className="detail-body">{content.body}</div>
      )}

      {isVideo && content.body && (
        <div className="detail-body">{content.body}</div>
      )}

      {Array.isArray(content.tags) && content.tags.length > 0 && (
        <div className="stack stack-2">
          <span className="text-3 text-xs fw-7" style={{ letterSpacing: '0.04em' }}>
            TAG
          </span>
          <div className="tags">
            {content.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function BackArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
