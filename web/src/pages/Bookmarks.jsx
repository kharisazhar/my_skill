import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listBookmarks } from '../api/bookmarks'
import ContentCard from '../components/ContentCard'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import Button from '../components/Button'
import { BookmarkIcon } from '../components/icons'

export default function Bookmarks() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    listBookmarks()
      .then((data) => {
        if (!active) return
        setItems(Array.isArray(data?.items) ? data.items : [])
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Gagal memuat bookmark.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  // When a card is un-bookmarked, remove it from the list live.
  function handleToggle(content, bookmarked) {
    if (!bookmarked) {
      setItems((prev) => prev.filter((c) => c._id !== content._id))
    }
  }

  return (
    <div className="container page stack stack-5">
      <div className="stack stack-1">
        <p className="eyebrow">Koleksi kamu</p>
        <h1 className="greeting__hi">Bookmark</h1>
        <p className="greeting__sub">Konten yang kamu simpan untuk dibaca nanti.</p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <Loader label="Memuat bookmark…" />
      ) : items.length === 0 && !error ? (
        <EmptyState
          icon={<BookmarkIcon size={26} />}
          title="Belum ada bookmark"
          message="Simpan artikel atau video favoritmu dengan menekan ikon bookmark di kartu konten."
          action={
            <Link to="/">
              <Button variant="secondary">Jelajahi konten</Button>
            </Link>
          }
        />
      ) : (
        <div className="content-grid">
          {items.map((content) => (
            <ContentCard
              key={content._id}
              content={content}
              initialBookmarked={true}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}
