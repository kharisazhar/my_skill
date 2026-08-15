# Roadmap & Status — My Skill

Status board yang memetakan tiap item rubrik ke deliverable dan kondisinya saat ini.

Legenda: **Done** ✅ · **In progress** 🚧 · **Todo** ⬜

---

## Status Board (per Rubric)

| Bobot | Rubric item        | Deliverable                                          | Status | Catatan                                                              |
| ----: | ------------------ | ---------------------------------------------------- | :----: | ------------------------------------------------------------------- |
|  10%  | Figma UI/UX        | File Figma: 6 layar mobile + komponen                | 🚧     | Register, Login, Home **selesai**; Detail, Bookmarks, Profile finalisasi |
|  15%  | Web ≥ 4 halaman    | `web/` (Vite + React) runnable + deploy URL          | 🚧     | Scaffolding Vite ada; halaman & integrasi API dikerjakan            |
|  15%  | Mobile ≥ 4 halaman | `mobile/` (Expo) + APK / Expo QR                     | 🚧     | Scaffolding Expo + navigation ada; layar dikerjakan                 |
|  15%  | Server + Database  | `backend/` (Express + MongoDB Atlas)                 | ✅     | Selesai; butuh `MONGODB_URI` Atlas untuk dijalankan                 |
|   —   | Dokumentasi        | Flow, link Figma & hosting, screenshot               | ✅     | README + docs (design, user-flow, API, roadmap) — dokumen ini       |

---

## Detail per Komponen

### Backend — ✅ Done (butuh URI untuk run)
- Auth (register/login/me) dengan JWT + bcrypt, seluruh route konten & bookmark terproteksi.
- Endpoint konten (list + search/filter, categories, by id/slug) dan bookmark (list, toggle).
- Model `User` & `Content`, error handler terpusat, seeder 9 konten + demo user.
- **Belum bisa run tanpa:** `MONGODB_URI` (MongoDB Atlas) di `.env`.

### Web — 🚧 In progress
- Scaffolding Vite + React + React Router siap; `VITE_API_URL` mengarah ke backend.
- **Sisa:** halaman Login/Register, Home (search + filter), Detail, Bookmarks/Profile; ProtectedRoute; simpan token; styling sesuai design system. Target ≥ 4 halaman.

### Mobile — 🚧 In progress
- Scaffolding Expo + React Navigation (native-stack + bottom-tabs), theme, config API URL siap.
- **Sisa:** layar Login/Register, Home, Detail (article body / YouTube via `react-native-webview`), Bookmarks, Profile; AsyncStorage token; build APK / QR. Target ≥ 4 halaman.

### Figma — 🚧 In progress (partial)
- **Selesai:** Register, Login, Home.
- **Finalisasi:** Detail, Bookmarks, Profile.
- Komponen: Button, Input, CategoryChip, CategoryTag, ContentCard (Article/Video), BottomTabBar, SearchBar, Avatar.

### Dokumentasi — ✅ Done
- `README.md`, `docs/DESIGN.md`, `docs/USER-FLOW.md`, `docs/API.md`, `docs/ROADMAP.md`.
- **Sisa (opsional):** tambahkan screenshot layar & isi tabel link hosting saat sudah deploy.

---

## Langkah Berikutnya

1. **Backend:** buat cluster MongoDB Atlas, isi `.env`, jalankan `npm run seed` lalu `npm run dev`.
2. **Web:** implementasikan halaman + integrasi API, uji happy path, deploy (mis. Vercel/Netlify), isi Web deploy URL.
3. **Mobile:** implementasikan layar + integrasi API (pakai LAN IP), build APK / siapkan Expo QR.
4. **Figma:** selesaikan Detail, Bookmarks, Profile.
5. **Docs:** tambahkan screenshot dan lengkapi tabel Links & Hosting di `README.md`.

---

## Yang Perlu Disediakan Pengguna

| Kebutuhan                         | Untuk apa                                     | Status |
| --------------------------------- | --------------------------------------------- | :----: |
| **MongoDB Atlas connection URI**  | Menjalankan backend + seed data               | ⬜     |
| **JWT secret** (string acak)      | Menandatangani token di `.env`                | ⬜     |
| **Figma plan upgrade** (bila perlu) | Menyelesaikan 3 layar tersisa                 | ⬜     |
| **Hosting** (opsional)            | Web deploy URL, backend deploy URL, APK link  | ⬜     |
| **LAN IP komputer**               | `expo.extra.apiUrl` agar HP fisik konek       | ⬜     |
