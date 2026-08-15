# Alur End-to-End — My Skill

Dokumen ini menjelaskan **alur end-to-end** platform **My Skill** secara menyeluruh: dari pengguna membuka aplikasi, melewati gerbang login, menjelajah konten, hingga menyimpan bookmark dan keluar. Prosa dalam Bahasa Indonesia; istilah teknis (JWT, endpoint, token, Bearer) dibiarkan dalam Bahasa Inggris agar tetap presisi.

Dokumen terkait: alur ringkas ada di [`USER-FLOW.md`](USER-FLOW.md), referensi endpoint lengkap di [`API.md`](API.md), dan langkah deploy cloud di [`DEPLOYMENT.md`](DEPLOYMENT.md).

---

## 1. Ringkasan

**My Skill** adalah platform berbagi konten praktik untuk siswa **SMK** (Sekolah Menengah Kejuruan) bidang teknik. Siswa dapat **membaca artikel** dan **menonton video** tutorial keterampilan praktis, dibagi ke dalam tiga kategori: **Otomotif, Rumah, dan Kerajinan**. Setiap konten berbentuk **artikel** (punya `body`) atau **video** (YouTube embed dari `youtubeId`).

Alur besarnya sederhana namun **auth-gated** (wajib login):

1. Aplikasi (Web atau Mobile) dibuka lalu memeriksa apakah ada **token** tersimpan.
2. Jika belum ada token, pengguna **Daftar** atau **Masuk** terlebih dahulu.
3. Setelah punya token, pengguna masuk ke **Beranda**, mencari/memfilter konten, membuka **Detail**, menyimpan **Bookmark**, melihat **Profil**, lalu **Keluar**.
4. Semua data (auth, konten, bookmark) berasal dari **satu Express REST API** yang terhubung ke **MongoDB**. Web dan Mobile hanya bertindak sebagai **API client**.

Kunci keamanannya: **seluruh route konten dan bookmark terproteksi**. Tanpa token JWT yang valid pada header `Authorization: Bearer <token>`, API menolak permintaan dengan `401`.

---

## 2. Alur Pengguna (User Journey)

```mermaid
flowchart TD
  Start([Buka aplikasi Web/Mobile]) --> Gate{Ada token<br/>tersimpan & valid?}

  Gate -- "Belum login / tidak ada token" --> Auth[Layar Daftar / Masuk]
  Auth --> Register["Daftar<br/>POST /api/auth/register"]
  Auth --> Login["Masuk<br/>POST /api/auth/login"]
  Register --> Save[Simpan token + user di client]
  Login --> Save
  Save --> Home

  Gate -- "Sudah login (token valid)" --> Home[Beranda]

  subgraph Protected["ProtectedRoute — wajib login (Bearer token)"]
    Home --> Search[Cari / Filter kategori<br/>GET /api/contents?q=&category=&type=]
    Search --> Detail[Detail konten<br/>GET /api/contents/:idOrSlug]
    Detail -- "type = article" --> ReadBody[Baca body artikel]
    Detail -- "type = video" --> WatchYT[Tonton YouTube embed]
    ReadBody --> Bookmark
    WatchYT --> Bookmark
    Bookmark[Simpan / hapus Bookmark<br/>POST /api/bookmarks/:id/toggle]
    Bookmark --> Bookmarks[Bookmark<br/>GET /api/bookmarks]
    Home --> Bookmarks
    Home --> Profile[Profil<br/>GET /api/auth/me]
    Bookmarks --> Profile
  end

  Profile --> Logout[Keluar: hapus token]
  Logout --> Auth

  Expired{Token invalid /<br/>kedaluwarsa? (401)}
  Search -. "401" .-> Expired
  Detail -. "401" .-> Expired
  Bookmark -. "401" .-> Expired
  Expired -- "Ya" --> Logout
```

### Penjelasan tiap langkah

- **Buka aplikasi.** Saat aplikasi diluncurkan, client langsung memeriksa apakah ada token tersimpan (web: `localStorage`, mobile: `AsyncStorage`).
- **Gerbang login (ProtectedRoute).** Bila belum ada token, pengguna diarahkan ke layar **Daftar / Masuk**. Semua layar di dalam blok `Protected` hanya bisa diakses setelah token tersedia dan valid.
- **Daftar / Masuk.**
  - **Daftar** (`POST /api/auth/register`): isi Nama, Email, Password (minimal 8 karakter). Server membuat akun lalu mengembalikan `{ token, user }`.
  - **Masuk** (`POST /api/auth/login`): isi Email + Password. Server memverifikasi lalu mengembalikan `{ token, user }`.
  - Client menyimpan token dan data user, lalu masuk ke **Beranda**.
- **Beranda.** Menampilkan chip kategori (`GET /api/contents/categories`) dan daftar konten (`GET /api/contents`, diurutkan terbaru dulu).
- **Cari / Filter kategori.** Pengguna mengetik di kolom pencarian (`?q=`) dan/atau memilih kategori (`?category=Otomotif`) dan/atau tipe (`?type=video`). Daftar konten diperbarui sesuai filter.
- **Detail konten** (`GET /api/contents/:idOrSlug`). Bisa diakses lewat ObjectId 24-hex maupun slug.
  - **Artikel** (`type = article`): tampilkan `body` untuk dibaca.
  - **Video** (`type = video`): tampilkan YouTube embed dari `youtubeId`.
- **Simpan Bookmark** (`POST /api/bookmarks/:contentId/toggle`). Toggle: menambah bila belum ada, menghapus bila sudah ada.
- **Bookmark** (`GET /api/bookmarks`). Menampilkan seluruh konten yang disimpan pengguna (sudah di-populate menjadi objek Content penuh).
- **Profil** (`GET /api/auth/me`). Menampilkan nama & email dari token.
- **Keluar (Logout).** Token dihapus dari client, pengguna kembali ke layar **Masuk**.
- **Token kedaluwarsa.** Bila request terproteksi mengembalikan `401` (token hilang/kedaluwarsa), client otomatis menghapus token dan mengarahkan pengguna kembali ke layar **Masuk**.

---

## 3. Alur Teknis (Technical Flow)

Sequence berikut menggambarkan dua operasi inti yang berurutan: **login** lalu **fetch konten** dengan token.

```mermaid
sequenceDiagram
  participant App as Aplikasi (Web/Mobile)
  participant API as API Express
  participant DB as MongoDB

  Note over App,DB: 1) Login — menukar email/password dengan JWT
  App->>API: POST /api/auth/login { email, password }
  API->>DB: findOne({ email }).select('+passwordHash')
  DB-->>API: User (beserta passwordHash)
  API->>API: bcrypt.compare(password, passwordHash)
  alt Password cocok
    API->>API: signToken(user._id) → JWT (exp default 30d)
    API-->>App: 200 { token, user }
    App->>App: Simpan token (localStorage / AsyncStorage)
  else Password salah / user tidak ada
    API-->>App: 401 { message: "Email atau kata sandi salah" }
  end

  Note over App,DB: 2) Fetch konten — token dikirim sebagai Bearer di tiap request
  App->>API: GET /api/contents?category=Otomotif<br/>Authorization: Bearer <token>
  API->>API: middleware protect → verifikasi JWT, lampirkan req.user
  API->>DB: Content.find(filter).sort({ createdAt: -1 })
  DB-->>API: Daftar konten
  API-->>App: 200 { count, items }
```

### Cara token disimpan & dikirim

- **Penyimpanan token.** Setelah login/register berhasil, client menyimpan JWT:
  - **Web:** di `localStorage` (bertahan meski tab ditutup).
  - **Mobile:** di `AsyncStorage` (penyimpanan persisten Expo/React Native).
- **Pengiriman token.** Setiap request ke route terproteksi menyertakan header:

  ```
  Authorization: Bearer <token>
  ```

- **Verifikasi di server.** Middleware `protect` memverifikasi JWT, mengambil user dari database, lalu melampirkannya ke `req.user` sebelum controller berjalan. Token berisi `{ id }` dan berlaku selama `JWT_EXPIRES_IN` (default `30d`).
- **Penanganan 401.** Bila token tidak ada, bukan Bearer, invalid, atau kedaluwarsa, API mengembalikan `401`. Client menghapus token lalu mengarahkan pengguna kembali ke layar Masuk.

---

## 4. Peran tiap komponen

| Komponen    | Teknologi                             | Peran dalam alur end-to-end                                                                                       |
| ----------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Backend** | Node.js + Express 4, JWT + bcryptjs   | Satu-satunya sumber data. Menangani register/login (JWT), memverifikasi token via middleware `protect`, menyajikan konten (search + filter) & bookmark. Jalan lokal di **port 5050** (macOS: port 5000 dipakai AirPlay). |
| **Web**     | React + Vite (SPA)                    | API client murni. Simpan token di `localStorage`, kirim `Bearer` tiap request, render Beranda/Detail/Bookmark/Profil. Dev server di **:5173**, API base dari `VITE_API_URL`. |
| **Mobile**  | React Native + Expo                   | API client murni. Simpan token di `AsyncStorage`, kirim `Bearer` tiap request. API base dari `expo.extra.apiUrl` di `app.json` (HP fisik wajib pakai **LAN IP**, bukan `localhost`). |
| **Database**| MongoDB + Mongoose 8                  | Menyimpan koleksi **User** (dengan `passwordHash` & daftar `bookmarks`) dan **Content** (9 seed: 3 per kategori, campuran artikel/video). Diakses hanya oleh backend via Mongoose. |
