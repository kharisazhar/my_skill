# My Skill

**My Skill** adalah platform berbagi konten praktik untuk siswa **SMK** (Sekolah Menengah Kejuruan) bidang teknik di Indonesia. Siswa bisa **membaca artikel** dan **menonton video** tutorial keterampilan praktis — mulai dari **membuat barang** hingga **perbaikan kendaraan & rumah**. Konten dibagi ke dalam tiga kategori (**Otomotif, Rumah, Kerajinan**) dan setiap konten berupa **artikel** (punya body) atau **video** (YouTube embed). Akses ke seluruh konten **mewajibkan register + login** terlebih dahulu (auth-gated).

Ini adalah proyek tugas kuliah full-stack berbentuk **monorepo**: backend (API), web, dan mobile.

---

## Arsitektur

```mermaid
flowchart LR
  subgraph Clients
    W["Web (React + Vite)<br/>:5173"]
    M["Mobile (React Native + Expo)"]
  end
  API["Express REST API<br/>:5050 (lokal macOS)<br/>JWT + bcrypt"]
  DB[("MongoDB<br/>(Atlas / lokal)")]

  W -- "HTTP / JSON<br/>Bearer token" --> API
  M -- "HTTP / JSON<br/>Bearer token" --> API
  API -- "Mongoose" --> DB
```

Web dan Mobile adalah **API client murni** — semua data (auth, konten, bookmark) berasal dari satu Express API yang terhubung ke MongoDB Atlas.

---

## Struktur Monorepo

```
my_skill/
├── backend/            # Express + MongoDB Atlas REST API (JWT auth)
│   └── src/
│       ├── server.js         # app entry + route mounting
│       ├── config/db.js      # koneksi Mongoose
│       ├── models/           # User, Content
│       ├── middleware/       # auth (JWT), error handlers
│       ├── controllers/      # auth, content, bookmark
│       ├── routes/           # /auth, /contents, /bookmarks
│       ├── data/contents.js  # 9 seed content
│       └── seed/seed.js      # DB seeder
├── web/                # Vite + React SPA (client web)
├── mobile/             # Expo + React Native (client mobile)
├── docs/               # Dokumentasi (design, user flow, API, roadmap)
└── README.md           # file ini
```

---

## Cara Menjalankan (Local)

Jalankan **backend dulu**, lalu web dan/atau mobile. Ketiganya berdiri sendiri.

> **Catatan penting sebelum mulai:**
> - **Node 20 wajib.** Mesin ini default Node 14 → jalankan `nvm use 20` di tiap folder sebelum `npm install`.
> - **Backend memakai port 5050 di macOS**, bukan 5000. Port 5000 dipakai **AirPlay Receiver**. `server.js` membaca `process.env.PORT`, jadi cukup set `PORT=5050` di `backend/.env`.
> - **Web** butuh `npm install --legacy-peer-deps` (peer-dependency Vite).
> - Untuk deploy cloud, lihat [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md). Untuk alur end-to-end aplikasi, lihat [`docs/E2E-FLOW.md`](docs/E2E-FLOW.md).

### 1. Backend (`/backend`)

```bash
cd backend
nvm use 20                 # mesin ini default Node 14 — WAJIB switch dulu
npm install
cp env.example .env        # lalu isi MONGODB_URI, JWT_SECRET, PORT=5050
npm run seed               # muat 9 konten contoh + 1 demo user
npm run dev                # berjalan di http://localhost:5050
```

Isi `.env` minimal:

```env
# Opsi A — MongoDB Atlas (cloud, free tier)
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/myskill?retryWrites=true&w=majority
# Opsi B — MongoDB lokal (Docker/Homebrew/mongod)
# MONGODB_URI=mongodb://127.0.0.1:27017/myskill
JWT_SECRET=ganti_dengan_string_acak_panjang
PORT=5050
```

> **Pilih salah satu database:**
> - **(A) Atlas** — buat cluster gratis di <https://www.mongodb.com/atlas> → Database Access (buat user) → Network Access (`0.0.0.0/0` untuk dev) → Connect → Drivers → salin string `mongodb+srv://.../myskill?...` ke `MONGODB_URI`. (Beberapa jaringan membatasi TLS Atlas — coba pakai hotspot bila gagal konek.)
> - **(B) Lokal** — `mongodb://127.0.0.1:27017/myskill`. Cara tercepat menyalakan MongoDB lokal: `docker run -d -p 27017:27017 mongo` (atau via Homebrew / `mongod` yang diunduh).

**Demo credentials** (setelah `npm run seed`):

```
email:    demo@myskill.id
password: password123
```

### 2. Web (`/web`)

```bash
cd web
nvm use 20
npm install --legacy-peer-deps    # flag wajib (peer-dependency Vite)
cp env.example .env               # set VITE_API_URL=http://localhost:5050
npm run dev                       # berjalan di http://localhost:5173
```

`web/.env`:

```env
VITE_API_URL=http://localhost:5050
```

### 3. Mobile (`/mobile`)

```bash
cd mobile
nvm use 20
npm install
# HP fisik tidak bisa pakai localhost — set expo.extra.apiUrl di app.json
# ke LAN IP komputer + port 5050, mis. "http://192.168.1.10:5050".
# Cari LAN IP: macOS `ipconfig getifaddr en0` | Windows `ipconfig` | Linux `hostname -I`
npx expo start                    # scan QR dengan Expo Go
```

> Di HP fisik, `localhost` merujuk ke HP itu sendiri — bukan komputermu. Gunakan **LAN IP** komputer (mis. `http://192.168.1.10:5050`), dan pastikan HP + komputer berada di **Wi-Fi yang sama**.

---

## Links & Hosting

| Item                | URL                                                                 |
| ------------------- | ------------------------------------------------------------------- |
| Figma design        | <https://www.figma.com/design/cFgqxhuyA0O4K8Xp2qlZVG>               |
| Web (live)          | <https://my-skill-henna.vercel.app>                                 |
| Backend API (live)  | <https://myskill-production.up.railway.app>                         |
| Swagger / API docs  | <https://myskill-production.up.railway.app/api/docs>                |
| Database            | MongoDB Atlas — database `myskill` (seeded: 9 konten + demo user)   |
| Mobile APK (install)| <https://expo.dev/accounts/kharisazhar/projects/my-skill/builds/cffa67ab-3306-4e13-8f7a-2823eb081dd9> |
| Mobile APK (direct) | <https://expo.dev/artifacts/eas/YH-8PUm7J1dvyQaQKXNJTp7xPAAd9xM_C9dej7XB7kk.apk> |
| Mobile (Expo Go)    | `cd mobile && npx expo start` → scan QR (app terhubung ke API cloud) |
| Expo project        | <https://expo.dev/accounts/kharisazhar/projects/my-skill>           |

---

## Deliverables & Rubric Checklist

| Bobot | Item              | Deliverable                                                                                   | Status               |
| ----: | ----------------- | --------------------------------------------------------------------------------------------- | -------------------- |
|  10%  | Figma UI/UX       | Design system + komponen + **6 layar lengkap** (Register, Login, Home, Detail, Bookmarks, Profile) | ✅ Done |
|  15%  | Web ≥ 4 halaman   | 6 halaman, **live** di Vercel → <https://my-skill-henna.vercel.app>                            | ✅ Done              |
|  15%  | Mobile ≥ 4 halaman| 6 layar; **APK** (EAS build) + Expo Go, terhubung API cloud                                    | ✅ Done              |
|  15%  | Server + Database | Express + MongoDB Atlas, **live** di Railway → <https://myskill-production.up.railway.app>     | ✅ Done              |
|   —   | Dokumentasi       | README + `docs/` (design, E2E flow, API, deployment, submission)                              | ✅ Done              |

Detail status per item ada di [`docs/ROADMAP.md`](docs/ROADMAP.md).

---

## Dokumentasi

- [`docs/DESIGN.md`](docs/DESIGN.md) — design system (warna, tipografi, komponen, 6 layar).
- [`docs/E2E-FLOW.md`](docs/E2E-FLOW.md) — alur end-to-end (user journey + alur teknis + peran komponen).
- [`docs/USER-FLOW.md`](docs/USER-FLOW.md) — alur pengguna auth-gated + diagram.
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — panduan deploy cloud (Railway, Vercel, Atlas, Expo/EAS).
- [`docs/API.md`](docs/API.md) — referensi endpoint API lengkap.
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — status board & langkah berikutnya.
- [`docs/SUBMISSION.md`](docs/SUBMISSION.md) — ringkasan submission (link live, kredensial demo, checklist rubrik).
- [`backend/README.md`](backend/README.md) — setup detail backend.

---

## Stack

React (Vite) · React Native (Expo) · Node.js + Express 4 · MongoDB Atlas + Mongoose 8 · Auth JWT + bcryptjs · Font Plus Jakarta Sans.
