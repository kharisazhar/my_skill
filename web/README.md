# My Skill — Web (Vite + React)

Single-page app (SPA) untuk **My Skill**, platform berbagi konten keterampilan
untuk siswa SMK. Aplikasi ini adalah **klien API murni** dari backend Express
yang sudah dibangun — setiap layar mengambil data dari API (tidak ada konten
mock/hardcoded).

Stack: **Vite + React 18 (JSX)**, `react-router-dom` v6, autentikasi via React
Context (JWT di `localStorage`), fetch native yang dibungkus satu API client.

## Prasyarat

- **Node.js 20** (wajib). Jika memakai nvm:
  ```bash
  nvm use 20
  ```
  > Vite 5 tidak berjalan di Node 14/16. Pastikan `node -v` menampilkan v20.x.

## Setup

```bash
# dari folder web/
cp env.example .env      # buat konfigurasi environment
npm install              # pasang dependency
```

`.env` berisi:

```
VITE_API_URL=http://localhost:5000
```

Ubah `VITE_API_URL` bila backend berjalan di host/port lain.

## Menjalankan

```bash
npm run dev        # server dev di http://localhost:5173
npm run build      # build produksi ke dist/
npm run preview    # pratinjau hasil build
```

Pastikan backend Express berjalan (default `http://localhost:5000`) sebelum
membuka aplikasi, karena semua data diambil dari API.

Akun demo: `demo@myskill.id` / `password123`.

## Struktur

```
web/
  index.html                 # Google Fonts (Plus Jakarta Sans), #root
  vite.config.js             # plugin React, server.port 5173
  env.example                # contoh env (VITE_API_URL)
  src/
    main.jsx                 # BrowserRouter > AuthProvider > App
    App.jsx                  # definisi rute + ProtectedRoute
    styles/                  # global.css (token desain) + components.css
    api/                     # client.js, auth.js, contents.js, bookmarks.js
    context/AuthContext.jsx  # state auth global + useAuth()
    components/              # Navbar, ContentCard, Button, dll.
    pages/                  # Register, Login, Home, Detail, Bookmarks, Profile
    lib/thumb.js            # pemetaan gradien thumbnail
```

## Endpoint API per halaman

Semua request terproteksi mengirim header `Authorization: Bearer <token>`.
Respon `401` → token dihapus + diarahkan ke `/login`.

| Halaman / Rute        | Endpoint yang dipakai                                                        |
| --------------------- | --------------------------------------------------------------------------- |
| **Register** `/register` | `POST /api/auth/register`                                                |
| **Login** `/login`       | `POST /api/auth/login`                                                    |
| **(mount / restore)**    | `GET /api/auth/me` (dipanggil AuthProvider bila ada token di localStorage) |
| **Home** `/`             | `GET /api/contents/categories`, `GET /api/contents?q=&category=`          |
| **Detail** `/detail/:slug` | `GET /api/contents/:idOrSlug`, `POST /api/bookmarks/:contentId/toggle`  |
| **Bookmarks** `/bookmarks` | `GET /api/bookmarks`, `POST /api/bookmarks/:contentId/toggle`           |
| **Profile** `/profile`   | `GET /api/bookmarks` (untuk jumlah), aksi logout (lokal)                  |

## Alur autentikasi

1. Register/Login sukses → token disimpan di `localStorage` (`myskill_token`)
   dan user diset di context, lalu `navigate("/")`.
2. Saat aplikasi dimuat, bila ada token, `AuthProvider` memanggil `/api/auth/me`
   untuk memulihkan sesi. Bila 401, token dibersihkan dan user diarahkan ke login.
3. `<ProtectedRoute>` menahan render sampai proses restore selesai (`loading`),
   lalu memaksa login sebelum konten apa pun bisa diakses.
