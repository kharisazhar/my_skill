import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Avatar from './Avatar'

// Top navigation: logo, primary links, avatar + logout. Sticky.
export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  const linkClass = ({ isActive }) =>
    `navbar__link ${isActive ? 'is-active' : ''}`

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="brand-mark" aria-label="My Skill, ke Beranda">
          <span className="brand-logo" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 18V7l6 4 6-4v11"
                stroke="#fff"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>My Skill</span>
        </NavLink>

        <nav className="navbar__links" aria-label="Navigasi utama">
          <NavLink to="/" end className={linkClass}>
            <span>Beranda</span>
          </NavLink>
          <NavLink to="/bookmarks" className={linkClass}>
            <span>Bookmark</span>
          </NavLink>
          <NavLink to="/profile" className={linkClass}>
            <span>Profil</span>
          </NavLink>
        </nav>

        <div className="navbar__right">
          <NavLink to="/profile" aria-label="Buka profil">
            <Avatar name={user?.name} size="sm" />
          </NavLink>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={handleLogout}
          >
            Keluar
          </button>
        </div>
      </div>
    </header>
  )
}
