import { apiFetch } from './client'

// POST /api/auth/register -> { token, user }
export function register({ name, email, password }) {
  return apiFetch('/api/auth/register', {
    method: 'POST',
    body: { name, email, password },
    auth: false,
  })
}

// POST /api/auth/login -> { token, user }
export function login({ email, password }) {
  return apiFetch('/api/auth/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  })
}

// GET /api/auth/me -> { user }
export function me() {
  return apiFetch('/api/auth/me')
}
