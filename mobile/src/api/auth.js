import { apiFetch } from './client';

// POST /api/auth/register { name, email, password } -> { token, user }
export function register({ name, email, password }) {
  return apiFetch('/api/auth/register', {
    method: 'POST',
    auth: false,
    body: { name, email, password },
  });
}

// POST /api/auth/login { email, password } -> { token, user }
export function login({ email, password }) {
  return apiFetch('/api/auth/login', {
    method: 'POST',
    auth: false,
    body: { email, password },
  });
}

// GET /api/auth/me (auth) -> { user }
export function me() {
  return apiFetch('/api/auth/me', { method: 'GET' });
}

export default { register, login, me };
