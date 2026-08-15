# My Skill — Mobile App

Aplikasi mobile (Expo / React Native) untuk **My Skill**, platform berbagi konten
keterampilan vokasi SMK. Aplikasi ini adalah **klien API murni** — setiap layar
mengambil data dari backend Express yang sudah ada (tidak ada konten mock/hardcoded).

- Stack: Expo SDK 51, React Native 0.74, React 18 (JavaScript, tanpa TypeScript)
- Navigasi: React Navigation (native-stack + bottom-tabs)
- Auth: JWT disimpan di AsyncStorage
- Video YouTube: `react-native-webview` (embed `https://www.youtube.com/embed/<id>`)
- Semua teks UI dalam Bahasa Indonesia

---

## 1. Prasyarat

- **Node.js 20** (disarankan). Proyek ini butuh Node modern; Node 14 TIDAK cukup
  untuk menjalankan Expo SDK 51.
  ```bash
  nvm use 20      # atau: nvm install 20 && nvm use 20
  ```
- Aplikasi **Expo Go** di ponsel (Android/iOS), atau iOS Simulator / Android emulator.
- Backend **My Skill** berjalan di komputer kamu pada port `5000`.

## 2. Install dependency

```bash
cd mobile
npm install
```

## 3. Atur API_URL ke IP LAN komputer kamu  (LANGKAH PENTING)

Di ponsel fisik, `localhost` menunjuk ke **ponsel itu sendiri**, bukan komputermu —
jadi aplikasi tidak akan menemukan backend. Kamu HARUS memakai **alamat IP LAN**
komputer, misalnya `http://192.168.1.10:5000`.

Cari IP LAN komputer:

- macOS: `ipconfig getifaddr en0`  (atau System Settings > Wi-Fi > Details)
- Windows: `ipconfig` → cari "IPv4 Address"
- Linux: `hostname -I`

Lalu atur salah satu (yang mana saja):

- **Opsi A** — edit `src/config.js`, ubah `DEFAULT_API_URL` menjadi IP LAN kamu.
- **Opsi B** — edit `app.json`, isi `expo.extra.apiUrl` dengan IP LAN kamu
  (nilai ini menang atas `DEFAULT_API_URL`):
  ```json
  "extra": { "apiUrl": "http://192.168.1.10:5000" }
  ```

Catatan:
- Ponsel dan komputer harus di **jaringan Wi-Fi yang sama**.
- Backend sebaiknya listen di `0.0.0.0` (bukan hanya `127.0.0.1`) agar bisa diakses
  dari jaringan, dan firewall mengizinkan port `5000`.
- Untuk web / simulator di komputer yang sama, `http://localhost:5000` sudah cukup.

## 4. Jalankan

```bash
npx expo start
```

Lalu:
- **Ponsel**: pindai QR code dengan aplikasi Expo Go.
- **iOS Simulator**: tekan `i`.  **Android emulator**: tekan `a`.  **Web**: tekan `w`.

### Akun demo
Di layar Masuk tersedia tombol "Gunakan akun demo":

```
Email    : demo@myskill.id
Password : password123
```

---

## 5. Build APK Android (opsional)

Gunakan EAS Build (butuh akun Expo):

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

Profil `preview` menghasilkan **APK** yang bisa langsung dipasang di perangkat
Android. Setelah build selesai, unduh APK dari link yang diberikan EAS.

---

## 6. Struktur proyek

```
mobile/
  App.js                       # SafeArea + NavigationContainer + AuthProvider + RootNavigator
  app.json                     # konfigurasi Expo (name, slug, scheme, extra.apiUrl)
  babel.config.js
  package.json
  src/
    config.js                  # API_URL (baca override dari expo-constants extra)
    theme.js                   # token desain (warna, radius, spacing, gradien)
    api/
      client.js                # apiFetch: token AsyncStorage + Bearer + penanganan 401
      auth.js                  # register / login / me
      contents.js              # listContents / getCategories / getContent
      bookmarks.js             # listBookmarks / toggleBookmark
    context/
      AuthContext.js           # user/token/loading + login/register/logout; restore via me()
    navigation/
      RootNavigator.js         # !user -> Auth (Login/Register); user -> MainTabs
      MainTabs.js              # tab bawah: Beranda / Bookmark / Profil
    components/
      Button.js  Input.js  ContentCard.js  CategoryChip.js
      CategoryTag.js  SearchBar.js  Avatar.js  Loader.js  EmptyState.js
    screens/
      LoginScreen.js  RegisterScreen.js  HomeScreen.js
      DetailScreen.js  BookmarksScreen.js  ProfileScreen.js
```

## 7. Kontrak API (backend sudah dibuat)

Base URL = `API_URL`. Header pada request terproteksi: `Authorization: Bearer <token>`.
Respons non-2xx → `{ message }`. `401` → token dihapus + kembali ke Login.

- `POST /api/auth/register` `{ name, email, password }` → `{ token, user }`
- `POST /api/auth/login` `{ email, password }` → `{ token, user }`
- `GET  /api/auth/me` → `{ user }`
- `GET  /api/contents?q=&category=&type=` → `{ count, items:[Content] }`
- `GET  /api/contents/categories` → `{ categories:[...] }`
- `GET  /api/contents/:idOrSlug` → `{ item }`
- `GET  /api/bookmarks` → `{ count, items:[Content] }`
- `POST /api/bookmarks/:contentId/toggle` → `{ bookmarked, bookmarks:[id], message }`
