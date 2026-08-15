# User Flow — My Skill

Seluruh konten **auth-gated**: pengguna wajib **register/login** sebelum bisa melihat apa pun. Token JWT disimpan di client (localStorage pada web, AsyncStorage pada mobile) dan dikirim sebagai `Authorization: Bearer <token>` di setiap request konten/bookmark.

---

## 1. Alur Utama (Flowchart)

```mermaid
flowchart TD
  Start([App diluncurkan]) --> Gate{Ada token<br/>tersimpan?}

  Gate -- "Tidak" --> Auth[Layar Login / Register]
  Auth --> Login["POST /api/auth/login"]
  Auth --> Register["POST /api/auth/register"]
  Login --> Save[Simpan token + user]
  Register --> Save
  Save --> Home

  Gate -- "Ya (valid)" --> Home[Home]

  subgraph Protected["ProtectedRoute — butuh Bearer token"]
    Home --> SearchFilter[Cari / Filter kategori<br/>GET /api/contents?q=&category=&type=]
    SearchFilter --> Detail[Detail konten<br/>GET /api/contents/:idOrSlug]
    Detail -- "article" --> Body[Baca body artikel]
    Detail -- "video" --> Embed[Tonton YouTube embed]
    Body --> Bookmark
    Embed --> Bookmark
    Bookmark[Toggle bookmark<br/>POST /api/bookmarks/:id/toggle]
    Bookmark --> Bookmarks[Bookmarks<br/>GET /api/bookmarks]
    Home --> Bookmarks
    Home --> Profile[Profile<br/>GET /api/auth/me]
    Bookmarks --> Profile
  end

  Profile --> Logout[Logout: hapus token]
  Logout --> Auth

  ExpiredCheck{Token invalid /<br/>kedaluwarsa?}
  SearchFilter -. "401" .-> ExpiredCheck
  Detail -. "401" .-> ExpiredCheck
  ExpiredCheck -- "Ya" --> Logout
```

**ProtectedRoute gate:** setiap layar di dalam blok `Protected` hanya bisa diakses jika token ada dan valid. Bila request mengembalikan `401` (token hilang/kedaluwarsa), client menghapus token dan mengarahkan pengguna kembali ke Login.

---

## 2. Happy Path (langkah demi langkah)

1. Pengguna membuka app. Tidak ada token tersimpan → diarahkan ke **Login**.
2. Pengguna belum punya akun → tap **Daftar**, isi Nama/Email/Password → `POST /api/auth/register`.
3. Server membuat akun, mengembalikan `{ token, user }`. Client menyimpan token → masuk ke **Home**.
4. Di **Home**, client memuat chip kategori (`GET /api/contents/categories`) dan daftar konten (`GET /api/contents`).
5. Pengguna mengetik di **SearchBar** dan/atau memilih **CategoryChip** (mis. Otomotif) → daftar difilter via `?q=` dan `?category=`.
6. Pengguna tap sebuah **ContentCard** → **Detail** (`GET /api/contents/:idOrSlug`). Jika `type=article` tampil body; jika `type=video` tampil YouTube embed dari `youtubeId`.
7. Pengguna tap **bookmark** → `POST /api/bookmarks/:contentId/toggle` (`bookmarked: true`).
8. Pengguna buka tab **Bookmarks** (`GET /api/bookmarks`) → konten yang disimpan muncul.
9. Pengguna buka tab **Profile** (`GET /api/auth/me`) → melihat nama/email → tap **Keluar** (logout): token dihapus, kembali ke **Login**.

---

## 3. Sequence Diagram — Login

```mermaid
sequenceDiagram
  participant U as User
  participant C as Client (Web/Mobile)
  participant A as Express API
  participant DB as MongoDB Atlas

  U->>C: Isi email + password, tap "Masuk"
  C->>A: POST /api/auth/login { email, password }
  A->>DB: findOne({ email }).select('+passwordHash')
  DB-->>A: User (dengan passwordHash)
  A->>A: bcrypt.compare(password, passwordHash)
  alt Password cocok
    A->>A: signToken(user._id)  (JWT, exp 30d)
    A-->>C: 200 { token, user }
    C->>C: Simpan token (localStorage / AsyncStorage)
    C-->>U: Redirect ke Home
  else Password salah / user tidak ada
    A-->>C: 401 { message: "Email atau kata sandi salah" }
    C-->>U: Tampilkan pesan error
  end
```

Request terproteksi berikutnya menyertakan header `Authorization: Bearer <token>`. Middleware `protect` memverifikasi JWT dan melampirkan user ke request sebelum controller berjalan.
