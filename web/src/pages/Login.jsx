import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Input from '../components/Input'
import Button from '../components/Button'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login({ email: email.trim(), password })
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message || 'Gagal masuk. Coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card panel stack stack-5">
        <div className="stack stack-2">
          <span className="brand-mark">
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
          </span>
          <h1 style={{ fontSize: '1.5rem' }}>Selamat datang kembali</h1>
          <p className="text-2 text-sm">
            Masuk untuk mengakses konten keterampilan SMK.
          </p>
        </div>

        <div className="demo-hint">
          Akun demo: <code>demo@myskill.id</code> / <code>password123</code>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form className="stack stack-4" onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="nama@contoh.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Kata sandi"
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Masukkan kata sandi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" block size="lg" disabled={submitting}>
            {submitting ? 'Memproses…' : 'Masuk'}
          </Button>
        </form>

        <p className="text-sm text-2" style={{ textAlign: 'center' }}>
          Belum punya akun?{' '}
          <Link to="/register" className="link-brand">
            Daftar sekarang
          </Link>
        </p>
      </div>
    </div>
  )
}
