import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Input from '../components/Input'
import Button from '../components/Button'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message || 'Gagal mendaftar. Coba lagi.')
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
          <h1 style={{ fontSize: '1.5rem' }}>Buat akun baru</h1>
          <p className="text-2 text-sm">
            Gabung dan mulai belajar keterampilan praktis SMK.
          </p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form className="stack stack-4" onSubmit={handleSubmit}>
          <Input
            label="Nama lengkap"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Nama kamu"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
            autoComplete="new-password"
            placeholder="Minimal 6 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
          <Button type="submit" block size="lg" disabled={submitting}>
            {submitting ? 'Memproses…' : 'Daftar'}
          </Button>
        </form>

        <p className="text-sm text-2" style={{ textAlign: 'center' }}>
          Sudah punya akun?{' '}
          <Link to="/login" className="link-brand">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  )
}
