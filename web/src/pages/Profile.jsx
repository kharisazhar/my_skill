import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { listBookmarks } from '../api/bookmarks'
import Avatar from '../components/Avatar'
import Button from '../components/Button'

function formatDate(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '-'
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // Prefer the authoritative bookmarks count from the API; fall back to
  // the cached user.bookmarks length.
  const [bookmarkCount, setBookmarkCount] = useState(
    user?.bookmarks?.length ?? 0
  )

  useEffect(() => {
    let active = true
    listBookmarks()
      .then((data) => {
        if (!active) return
        if (typeof data?.count === 'number') setBookmarkCount(data.count)
        else if (Array.isArray(data?.items)) setBookmarkCount(data.items.length)
      })
      .catch(() => {
        // Keep the fallback value.
      })
    return () => {
      active = false
    }
  }, [])

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="container page stack stack-5">
      <div className="stack stack-1">
        <p className="eyebrow">Akun</p>
        <h1 className="greeting__hi">Profil</h1>
      </div>

      <div className="panel stack stack-5">
        <div className="profile-head">
          <Avatar name={user?.name} size="lg" />
          <div className="stack stack-1">
            <span className="fw-8" style={{ fontSize: '1.2rem' }}>
              {user?.name || 'Pengguna'}
            </span>
            <span className="text-2 text-sm">{user?.email}</span>
          </div>
        </div>

        <div className="row row-gap-3">
          <div className="stat">
            <div className="stat__num">{bookmarkCount}</div>
            <div className="stat__label">Konten disimpan</div>
          </div>
        </div>

        <div className="stack">
          <div className="info-row">
            <span className="info-row__label">Nama</span>
            <span className="info-row__value">{user?.name || '-'}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Email</span>
            <span className="info-row__value">{user?.email || '-'}</span>
          </div>
          <div className="info-row">
            <span className="info-row__label">Bergabung sejak</span>
            <span className="info-row__value">{formatDate(user?.createdAt)}</span>
          </div>
        </div>

        <hr className="divider" />

        <Button variant="danger" block onClick={handleLogout}>
          Keluar dari akun
        </Button>
      </div>
    </div>
  )
}
