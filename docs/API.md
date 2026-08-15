# API Reference — My Skill

Express + MongoDB Atlas REST API. Auth via **JWT + bcrypt**. Seluruh route konten & bookmark **terproteksi** — register/login wajib lebih dulu.

- **Base URL (dev):** `http://localhost:5000`
- **Content type:** `application/json`
- **Auth header (route terproteksi):** `Authorization: Bearer <token>`
- **Format error:** `{ "message": "..." }` (pesan dalam Bahasa Indonesia)
- **Demo user** (setelah `npm run seed`): `demo@myskill.id` / `password123`

---

## Endpoint Overview

| Method | Path                                | Auth | Deskripsi                                  |
| ------ | ----------------------------------- | :--: | ------------------------------------------ |
| GET    | `/`                                 |  —   | Health/info root                            |
| GET    | `/api/health`                       |  —   | Health check                                |
| POST   | `/api/auth/register`                |  —   | Buat akun, kembalikan token                 |
| POST   | `/api/auth/login`                   |  —   | Login, kembalikan token                     |
| GET    | `/api/auth/me`                      |  ✅  | Profil pengguna saat ini                    |
| GET    | `/api/contents`                     |  ✅  | List konten (search + filter)               |
| GET    | `/api/contents/categories`          |  ✅  | Daftar kategori untuk filter chip           |
| GET    | `/api/contents/:idOrSlug`           |  ✅  | Satu konten by ObjectId atau slug           |
| GET    | `/api/bookmarks`                    |  ✅  | Bookmark milik pengguna                     |
| POST   | `/api/bookmarks/:contentId/toggle`  |  ✅  | Tambah/hapus konten dari bookmark           |

---

## Object Shapes

### User (public)

Password (`passwordHash`) **tidak pernah** dikembalikan.

```json
{
  "id": "66f0a1b2c3d4e5f600000001",
  "name": "Budi Santoso",
  "email": "demo@myskill.id",
  "bookmarks": ["66f0a1b2c3d4e5f6000000aa"],
  "createdAt": "2026-08-15T09:00:00.000Z"
}
```

### Content

```json
{
  "_id": "66f0a1b2c3d4e5f6000000aa",
  "title": "Cara Mengganti Oli Mesin Motor Sendiri di Rumah",
  "slug": "ganti-oli-motor-sendiri",
  "category": "Otomotif",
  "type": "article",
  "author": "Budi Santoso",
  "excerpt": "Panduan langkah demi langkah mengganti oli mesin motor dengan aman...",
  "body": "Mengganti oli secara rutin adalah kunci mesin motor yang awet...",
  "youtubeId": "",
  "thumbnailGradient": "orange",
  "readMinutes": 5,
  "durationLabel": "",
  "tags": ["motor", "perawatan", "oli"],
  "createdAt": "2026-08-15T09:00:00.000Z",
  "updatedAt": "2026-08-15T09:00:00.000Z"
}
```

| Field               | Tipe            | Catatan                                                         |
| ------------------- | --------------- | -------------------------------------------------------------- |
| `category`          | enum            | `Otomotif` \| `Rumah` \| `Kerajinan`                           |
| `type`              | enum            | `article` \| `video`                                           |
| `body`              | string          | Terisi untuk **article** (kosong `""` untuk video)             |
| `youtubeId`         | string          | 11-char id untuk **video** embed (kosong `""` untuk article)   |
| `thumbnailGradient` | string          | `orange` \| `purple` \| `teal` \| `blue` \| `green`            |
| `readMinutes`       | number          | Menit baca (article)                                           |
| `durationLabel`     | string          | Durasi video, mis. `"12:30"`                                   |
| `tags`              | string[]        | Ikut dicari oleh `?q=`                                          |

---

## Auth Endpoints

### `POST /api/auth/register`

Buat akun baru. **Tidak** butuh auth.

**Body**

```json
{ "name": "Andi", "email": "andi@mail.com", "password": "password123" }
```

**201 Created**

```json
{
  "token": "<jwt>",
  "user": { "id": "...", "name": "Andi", "email": "andi@mail.com", "bookmarks": [], "createdAt": "..." }
}
```

**Error**

| Status | Kondisi                              | Body                                              |
| ------ | ------------------------------------ | ------------------------------------------------- |
| 400    | Field wajib kosong                    | `{ "message": "Nama, email, dan kata sandi wajib diisi" }` |
| 400    | Password < 8 karakter                 | `{ "message": "Kata sandi minimal 8 karakter" }`  |
| 409    | Email sudah terdaftar                 | `{ "message": "Email sudah terdaftar" }`          |

---

### `POST /api/auth/login`

Login akun. **Tidak** butuh auth.

**Body**

```json
{ "email": "demo@myskill.id", "password": "password123" }
```

**200 OK**

```json
{
  "token": "<jwt>",
  "user": { "id": "...", "name": "Budi Santoso", "email": "demo@myskill.id", "bookmarks": [], "createdAt": "..." }
}
```

**Error**

| Status | Kondisi                     | Body                                                  |
| ------ | --------------------------- | ----------------------------------------------------- |
| 400    | Email/password kosong        | `{ "message": "Email dan kata sandi wajib diisi" }`   |
| 401    | Email/password salah         | `{ "message": "Email atau kata sandi salah" }`        |

---

### `GET /api/auth/me` 🔒

Profil pengguna dari token. Butuh `Authorization: Bearer <token>`.

**200 OK**

```json
{ "user": { "id": "...", "name": "Budi Santoso", "email": "demo@myskill.id", "bookmarks": [], "createdAt": "..." } }
```

---

## Content Endpoints (🔒 semua terproteksi)

### `GET /api/contents`

List konten dengan pencarian & filter opsional. Diurutkan `createdAt` menurun (terbaru dulu).

**Query params**

| Param      | Contoh       | Deskripsi                                                                 |
| ---------- | ------------ | ------------------------------------------------------------------------ |
| `q`        | `oli`        | Pencarian case-insensitive di `title` / `excerpt` / `author` / `tags`.   |
| `category` | `Otomotif`   | `Otomotif` \| `Rumah` \| `Kerajinan`. `Semua` atau kosong = semua.       |
| `type`     | `video`      | `article` \| `video`.                                                    |

**200 OK**

```json
{
  "count": 3,
  "items": [ { "_id": "...", "title": "...", "category": "Otomotif", "type": "article", "...": "..." } ]
}
```

---

### `GET /api/contents/categories`

Daftar kategori untuk filter chip di Home.

**200 OK**

```json
{ "categories": ["Semua", "Otomotif", "Rumah", "Kerajinan"] }
```

---

### `GET /api/contents/:idOrSlug`

Ambil satu konten. `:idOrSlug` bisa berupa **ObjectId 24-hex** atau **slug** (mis. `ganti-oli-motor-sendiri`).

**200 OK**

```json
{ "item": { "_id": "...", "title": "...", "slug": "ganti-oli-motor-sendiri", "type": "article", "body": "...", "...": "..." } }
```

**404**

```json
{ "message": "Konten tidak ditemukan" }
```

---

## Bookmark Endpoints (🔒 semua terproteksi)

### `GET /api/bookmarks`

Konten yang disimpan pengguna saat ini (di-populate menjadi objek Content penuh).

**200 OK**

```json
{ "count": 1, "items": [ { "_id": "...", "title": "...", "category": "Rumah", "type": "video", "...": "..." } ] }
```

---

### `POST /api/bookmarks/:contentId/toggle`

Toggle: menambah bila belum ada, menghapus bila sudah ada. `:contentId` = ObjectId konten.

**200 OK** (baru ditambahkan)

```json
{
  "bookmarked": true,
  "bookmarks": ["66f0a1b2c3d4e5f6000000aa"],
  "message": "Ditambahkan ke bookmark"
}
```

**200 OK** (dihapus)

```json
{
  "bookmarked": false,
  "bookmarks": [],
  "message": "Dihapus dari bookmark"
}
```

**404**

```json
{ "message": "Konten tidak ditemukan" }
```

---

## Auth & Error Notes

- Route terproteksi memerlukan header `Authorization: Bearer <token>`. Tanpa header valid:
  - Tidak ada / bukan Bearer → `401 { "message": "Tidak ada token, akses ditolak" }`
  - Token invalid / kedaluwarsa → `401 { "message": "Token tidak valid atau kedaluwarsa" }`
  - User dari token tidak ada → `401 { "message": "Pengguna tidak ditemukan" }`
- Route tidak dikenal → `404 { "message": "Rute tidak ditemukan: <url>" }`
- Error validasi Mongoose → `400` dengan pesan gabungan; duplikat key → `409`.
- Token JWT berisi `{ id }` dan berlaku `JWT_EXPIRES_IN` (default `30d`).

---

## curl Examples

```bash
BASE=http://localhost:5000

# 1) Register
curl -s -X POST "$BASE/api/auth/register" \
  -H 'Content-Type: application/json' \
  -d '{"name":"Andi","email":"andi@mail.com","password":"password123"}'

# 2) Login — tangkap token ke variabel
TOKEN=$(curl -s -X POST "$BASE/api/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"email":"demo@myskill.id","password":"password123"}' \
  | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

# 3) List konten kategori Otomotif (terproteksi)
curl -s "$BASE/api/contents?category=Otomotif" \
  -H "Authorization: Bearer $TOKEN"

# 3b) Pencarian + filter tipe video
curl -s "$BASE/api/contents?q=rem&type=video" \
  -H "Authorization: Bearer $TOKEN"

# 4) Toggle bookmark sebuah konten (ganti <CONTENT_ID> dengan _id nyata)
curl -s -X POST "$BASE/api/bookmarks/<CONTENT_ID>/toggle" \
  -H "Authorization: Bearer $TOKEN"

# 5) Lihat bookmark
curl -s "$BASE/api/bookmarks" -H "Authorization: Bearer $TOKEN"
```
