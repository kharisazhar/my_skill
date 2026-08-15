// Central API client: wraps native fetch, injects the base URL + Bearer token,
// and normalizes error handling. A 401 clears the token and redirects to /login.

const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(
  /\/$/,
  ''
)

const TOKEN_KEY = 'myskill_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

// Error object carrying the HTTP status + parsed { message } from the API.
export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/**
 * apiFetch(path, { method, body, auth })
 *  - path: e.g. "/api/contents"
 *  - method: default "GET"
 *  - body: plain object, JSON-encoded automatically
 *  - auth: default true -> attaches "Authorization: Bearer <token>"
 */
export async function apiFetch(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  if (auth) {
    const token = getToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }

  let res
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch (networkErr) {
    throw new ApiError(
      'Tidak dapat terhubung ke server. Periksa koneksi atau backend.',
      0
    )
  }

  // 401 -> token invalid/expired: clear + bounce to login.
  if (res.status === 401) {
    clearToken()
    if (
      typeof window !== 'undefined' &&
      !window.location.pathname.startsWith('/login')
    ) {
      window.location.assign('/login')
    }
    throw new ApiError('Sesi berakhir. Silakan masuk kembali.', 401)
  }

  // Parse JSON body when present (some endpoints may return empty).
  let data = null
  const text = await res.text()
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
  }

  if (!res.ok) {
    const message =
      (data && data.message) || `Terjadi kesalahan (${res.status}).`
    throw new ApiError(message, res.status)
  }

  return data
}
