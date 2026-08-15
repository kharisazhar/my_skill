import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Detail from './pages/Detail'
import Bookmarks from './pages/Bookmarks'
import Profile from './pages/Profile'
import Button from './components/Button'
import EmptyState from './components/EmptyState'

// Wraps protected pages with the sticky Navbar + main content region.
function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">{children}</main>
    </div>
  )
}

function NotFound() {
  return (
    <div className="container page">
      <EmptyState
        title="Halaman tidak ditemukan"
        message="Tautan yang kamu buka tidak tersedia."
        action={
          <Link to="/">
            <Button variant="secondary">Ke Beranda</Button>
          </Link>
        }
      />
    </div>
  )
}

export default function App() {
  const { user } = useAuth()
  const location = useLocation()

  return (
    <Routes>
      {/* Public auth routes. If already logged in, bounce to home. */}
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login />}
      />
      <Route
        path="/register"
        element={user ? <Navigate to="/" replace /> : <Register />}
      />

      {/* Protected app routes. */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Home />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/detail/:slug"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Detail />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookmarks"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Bookmarks />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Profile />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Fallback. */}
      <Route
        path="*"
        element={
          <ProtectedRoute>
            <AppLayout>
              <NotFound key={location.pathname} />
            </AppLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
