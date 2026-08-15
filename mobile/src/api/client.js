import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config';

export const TOKEN_KEY = '@myskill/token';

// Optional hook the AuthContext registers so a 401 can force a logout.
let onUnauthorized = null;
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

export async function getToken() {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch (e) {
    return null;
  }
}

export async function setToken(token) {
  if (token) {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } else {
    await AsyncStorage.removeItem(TOKEN_KEY);
  }
}

export async function clearToken() {
  await AsyncStorage.removeItem(TOKEN_KEY);
}

/**
 * apiFetch — thin wrapper around fetch.
 *  - Prepends API_URL to the given path.
 *  - Attaches Authorization: Bearer <token> when a token is stored (unless auth:false).
 *  - Sends/parses JSON.
 *  - On non-2xx, throws an Error whose message comes from the body `{ message }`.
 *  - On 401, clears the token and calls the registered unauthorized handler.
 */
export async function apiFetch(path, { method = 'GET', body, auth = true, headers = {} } = {}) {
  const finalHeaders = { Accept: 'application/json', ...headers };

  if (body !== undefined) {
    finalHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = await getToken();
    if (token) {
      finalHeaders['Authorization'] = `Bearer ${token}`;
    }
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    // Most commonly: wrong API_URL / backend not reachable from the device.
    throw new Error(
      'Tidak dapat terhubung ke server. Pastikan API_URL diatur ke alamat IP LAN komputer Anda dan backend sedang berjalan.'
    );
  }

  // Parse JSON safely (some responses may be empty).
  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (e) {
      data = null;
    }
  }

  if (res.status === 401) {
    await clearToken();
    if (onUnauthorized) {
      onUnauthorized();
    }
    const msg = (data && data.message) || 'Sesi Anda telah berakhir. Silakan masuk kembali.';
    throw new Error(msg);
  }

  if (!res.ok) {
    const msg = (data && data.message) || `Terjadi kesalahan (${res.status}).`;
    throw new Error(msg);
  }

  return data;
}

export default apiFetch;
