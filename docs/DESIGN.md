# Design System — My Skill

Tema visual: **vibrant & energetic** — cerah, muda, dan bersemangat, cocok untuk siswa SMK. Font utama **Plus Jakarta Sans**. Konsisten antara web dan mobile.

**Figma:** <https://www.figma.com/design/cFgqxhuyA0O4K8Xp2qlZVG>

> **Status Figma:** 3 dari 6 layar sudah selesai — **Register, Login, Home**. Sedang difinalisasi — **Detail, Bookmarks, Profile**.

---

## 1. Color Palette

### Brand

| Warna   | Hex       | Swatch                                                                 | Penggunaan                         |
| ------- | --------- | --------------------------------------------------------------------- | ---------------------------------- |
| Orange  | `#FF6A2B` | ![orange](https://placehold.co/16x16/FF6A2B/FF6A2B.png)               | Warna utama, CTA, tombol primer    |
| Teal    | `#12B3A6` | ![teal](https://placehold.co/16x16/12B3A6/12B3A6.png)                 | Aksen, highlight sekunder          |
| Purple  | `#6C5CE7` | ![purple](https://placehold.co/16x16/6C5CE7/6C5CE7.png)               | Aksen, gradient kartu              |
| Pink    | `#FF5DA2` | ![pink](https://placehold.co/16x16/FF5DA2/FF5DA2.png)                 | Aksen dekoratif, gradient          |

### Category Colors

| Kategori   | Hex       | Swatch                                                        |
| ---------- | --------- | ------------------------------------------------------------ |
| Otomotif   | `#2F80ED` (blue)   | ![blue](https://placehold.co/16x16/2F80ED/2F80ED.png)   |
| Rumah      | `#27AE60` (green)  | ![green](https://placehold.co/16x16/27AE60/27AE60.png)  |
| Kerajinan  | `#8B5CF6` (purple) | ![purple](https://placehold.co/16x16/8B5CF6/8B5CF6.png) |

### Neutral / Surface

| Token   | Hex       | Swatch                                                        | Penggunaan            |
| ------- | --------- | ------------------------------------------------------------ | --------------------- |
| Text    | `#16172B` | ![text](https://placehold.co/16x16/16172B/16172B.png)       | Teks utama            |
| Surface | `#F5F6FA` | ![surface](https://placehold.co/16x16/F5F6FA/F5F6FA.png)     | Background halaman     |
| White   | `#FFFFFF` | ![white](https://placehold.co/16x16/FFFFFF/FFFFFF.png)       | Kartu, input, sheet   |

> **Thumbnail gradient** pada ContentCard memakai kunci warna dari field `thumbnailGradient` konten: `orange | purple | teal | blue | green`.

---

## 2. Typography — Plus Jakarta Sans

| Peran       | Weight        | Size   | Line-height | Contoh                    |
| ----------- | ------------- | ------ | ----------- | ------------------------- |
| Display     | 800 ExtraBold | 28–32  | 1.2         | Judul layar besar         |
| H1          | 700 Bold      | 24     | 1.25        | Judul halaman             |
| H2          | 700 Bold      | 20     | 1.3         | Judul section / kartu     |
| Body        | 400 Regular   | 16     | 1.5         | Isi artikel, deskripsi    |
| Body Small  | 500 Medium    | 14     | 1.45        | Excerpt, metadata         |
| Caption     | 500 Medium    | 12     | 1.4         | Label chip, tag, durasi   |
| Button      | 700 Bold      | 16     | 1           | Teks tombol               |

Weights yang dipakai: **400 / 500 / 700 / 800**.

---

## 3. Radius & Spacing

### Radius

| Token  | Nilai   | Penggunaan                          |
| ------ | ------- | ----------------------------------- |
| sm     | `10px`  | Input, chip kecil                   |
| md     | `14px`  | Tombol, tag                         |
| lg     | `20px`  | Kartu, sheet, kontainer besar       |
| pill   | `999px` | CategoryChip, Avatar, badge         |

### Spacing scale

Kelipatan 4: `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40`. Padding kartu default `16px`, gap antar kartu `12–16px`, margin layar `20px`.

---

## 4. Component Inventory

| Komponen        | Varian / Props                                                                 | Catatan                                                        |
| --------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| **Button**      | `primary` (orange fill), `secondary` (outline/teal), `ghost`; state disabled/loading | Radius md, teks Bold 16, full-width di form                    |
| **Input**       | text, email, password (toggle show/hide); state focus & error                  | Radius sm, label + helper/error text                          |
| **CategoryChip**| Selectable filter di Home: `Semua`, `Otomotif`, `Rumah`, `Kerajinan`           | Pill; aktif = warna kategori, non-aktif = surface              |
| **CategoryTag** | Badge non-interaktif di kartu/detail, per kategori                             | Warna sesuai category color (blue/green/purple)               |
| **ContentCard** | `Article` (badge menit baca) / `Video` (badge durasi + ikon play)              | Thumbnail gradient, judul, excerpt, author, CategoryTag       |
| **BottomTabBar**| Tab: Home · Bookmarks · Profile                                                | Mobile; ikon + label, indikator tab aktif (orange)            |
| **SearchBar**   | Input pencarian dengan ikon, debounce → query `?q=`                            | Di Home, radius pill/sm                                        |
| **Avatar**      | Inisial nama atau foto, ukuran sm/md/lg                                        | Bentuk pill (bulat); dipakai di Profile & header              |

---

## 5. Screens (6)

### 1. Register
- **Tujuan:** buat akun baru (register wajib sebelum akses konten).
- **Elemen:** Input Nama, Email, Password; Button primary "Daftar"; link ke Login.
- **API:** `POST /api/auth/register` → simpan token → masuk ke Home.

### 2. Login
- **Tujuan:** masuk ke akun yang sudah ada.
- **Elemen:** Input Email, Password (toggle show/hide); Button primary "Masuk"; link ke Register.
- **API:** `POST /api/auth/login` → simpan token → masuk ke Home.

### 3. Home
- **Tujuan:** jelajahi & temukan konten (layar utama setelah login).
- **Elemen:** header + Avatar, **SearchBar**, deretan **CategoryChip** (Semua/Otomotif/Rumah/Kerajinan), daftar **ContentCard** (Article/Video), **BottomTabBar**.
- **API:** `GET /api/contents/categories`, `GET /api/contents?q=&category=&type=`.

### 4. Detail
- **Tujuan:** baca artikel atau tonton video.
- **Elemen:** thumbnail/header, judul, CategoryTag, author + metadata; jika **article** → tampilkan `body`; jika **video** → **YouTube embed** dari `youtubeId`; tombol **bookmark** (toggle).
- **API:** `GET /api/contents/:idOrSlug`, `POST /api/bookmarks/:contentId/toggle`.

### 5. Bookmarks
- **Tujuan:** daftar konten yang disimpan pengguna.
- **Elemen:** daftar **ContentCard** dari bookmark, empty-state bila kosong, **BottomTabBar**.
- **API:** `GET /api/bookmarks`, `POST /api/bookmarks/:contentId/toggle` (untuk hapus).

### 6. Profile
- **Tujuan:** info akun & logout.
- **Elemen:** **Avatar** + nama + email, ringkasan (mis. jumlah bookmark), Button "Keluar" (logout → hapus token → kembali ke Login).
- **API:** `GET /api/auth/me`.

---

## Design Tokens (ringkas, untuk implementasi)

```js
export const colors = {
  orange: '#FF6A2B', teal: '#12B3A6', purple: '#6C5CE7', pink: '#FF5DA2',
  otomotif: '#2F80ED', rumah: '#27AE60', kerajinan: '#8B5CF6',
  text: '#16172B', surface: '#F5F6FA', white: '#FFFFFF',
};
export const radius = { sm: 10, md: 14, lg: 20, pill: 999 };
export const font = 'Plus Jakarta Sans';
```
