# My Skill — Submission Package

Ringkasan deliverable **My Skill** (platform konten praktik SMK) beserta link live, kredensial demo, dan cara verifikasi tiap item rubrik.

---

## 🔗 Link Penting

| Item | Link |
| --- | --- |
| **Web (live)** | https://my-skill-henna.vercel.app |
| **Backend API (live)** | https://myskill-production.up.railway.app |
| **Swagger / API Docs** | https://myskill-production.up.railway.app/api/docs |
| **Figma (UI/UX)** | https://www.figma.com/design/cFgqxhuyA0O4K8Xp2qlZVG |
| **Repository** | https://github.com/kharisazhar/my_skill |
| **Mobile APK (install)** | https://expo.dev/accounts/kharisazhar/projects/my-skill/builds/cffa67ab-3306-4e13-8f7a-2823eb081dd9 |
| **Expo project (mobile)** | https://expo.dev/accounts/kharisazhar/projects/my-skill |
| **Database** | MongoDB Atlas — database `myskill` (koleksi `users`, `contents`) |

### Kredensial demo
```
email:    demo@myskill.id
password: password123
```
(atau daftar akun baru langsung dari aplikasi)

---

## ✅ Checklist Rubrik

### 10% — Figma UI/UX
- Design system lengkap: 25 token warna, skala spacing/radius, 10 text style (Plus Jakarta Sans), 8 komponen (Button, Input, CategoryChip, CategoryTag, ContentCard[Article/Video], BottomTabBar, SearchBar, Avatar).
- **6 layar lengkap**: Register, Login, Home, Detail, Bookmarks, Profile — semuanya memakai design system & komponen yang sama.
- **Verifikasi:** buka link Figma.

### 15% — Web ≥ 4 halaman
- 6 halaman: Register, Login, Home (search + filter kategori), Detail (artikel / embed YouTube), Bookmarks, Profile.
- API-driven murni (React + Vite), route terproteksi (wajib login), token di `localStorage`.
- **Verifikasi:** buka https://my-skill-henna.vercel.app → login demo → cari/filter → buka video & artikel → bookmark → cek di tab Bookmark.

### 15% — Mobile ≥ 4 halaman
- 6 layar (Expo + React Native): Register, Login, Home, Detail, Bookmarks, Profile. Bottom-tab (Beranda/Bookmark/Profil), token di `AsyncStorage`, video via WebView YouTube.
- Terhubung ke **API cloud** (Railway), jadi jalan di mana saja.
- **Verifikasi:** install **APK** (link di atas) langsung di Android, ATAU `cd mobile && nvm use 20 && npm install && npx expo start` → scan QR pakai **Expo Go** (HP + komputer satu Wi-Fi).

### 15% — Server + Database
- Express + MongoDB Atlas (Mongoose), auth **JWT + bcrypt**, semua route konten terproteksi.
- Endpoint: `/api/auth` (register/login/me), `/api/contents` (list + search `?q=` + filter `?category=` + `/:idOrSlug` + `/categories`), `/api/bookmarks` (list + toggle).
- Seed: 9 konten (3 per kategori Otomotif/Rumah/Kerajinan, mix artikel/video real YouTube) + demo user.
- **Verifikasi:** `GET https://myskill-production.up.railway.app/api/health` → `{"status":"ok"}`; login demo memberi JWT; `GET /api/contents` (Bearer) → 9 item.

### Dokumentasi
- `README.md` (arsitektur, cara run, links, rubrik), `docs/DESIGN.md`, `docs/E2E-FLOW.md` (alur Bahasa + diagram), `docs/USER-FLOW.md`, `docs/API.md`, `docs/DEPLOYMENT.md`, dan file ini.

---

## 🧪 Verifikasi cepat (curl)

```bash
BASE=https://myskill-production.up.railway.app
# health
curl -s $BASE/api/health
# login demo → ambil token
TOKEN=$(curl -s -X POST $BASE/api/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"demo@myskill.id","password":"password123"}' | sed 's/.*"token":"\([^"]*\)".*/\1/')
# daftar konten Otomotif
curl -s "$BASE/api/contents?category=Otomotif" -H "Authorization: Bearer $TOKEN"
```

---

## 🏗️ Arsitektur singkat

```
Web (Vercel) ─┐
              ├─►  Express API (Railway)  ──►  MongoDB Atlas (myskill)
Mobile (Expo)─┘        JWT + bcrypt                users, contents
```

Semua data berasal dari satu REST API — tidak ada konten hardcoded di client.
</content>
