# Deployment Guide — My Skill

> **Ringkasan (Bahasa Indonesia)**
> Urutan deploy: (1) Buat database gratis di **MongoDB Atlas** dan salin URI-nya.
> (2) Deploy **backend** (Express) ke **Railway**, atur env var, lalu jalankan `seed` sekali.
> (3) Deploy **web** (Vite + React) ke **Vercel** dengan `VITE_API_URL` menunjuk ke URL backend Railway.
> (4) Jalankan **mobile** (Expo) lewat Expo Go untuk dev, atau build **APK** dengan EAS untuk dibagikan.
> Catatan lokal (macOS): backend memakai **port 5050** (port 5000 dipakai AirPlay Receiver).

---

This monorepo has three deployable parts:

| Part      | Folder     | Platform            | Config file            |
|-----------|------------|---------------------|------------------------|
| Backend   | `backend/` | Railway             | `railway.json`, `Procfile` |
| Web (SPA) | `web/`     | Vercel              | `vercel.json`          |
| Mobile    | `mobile/`  | Expo Go / EAS (APK) | `eas.json`, `app.json` |

Recommended order: **MongoDB Atlas → Railway (backend) → Vercel (web) → Mobile**.
The web and mobile apps are pure API clients, so the backend must be live first.

---

## 1. MongoDB Atlas (free tier)

1. Sign up / log in at <https://cloud.mongodb.com>.
2. **Create a cluster** → choose the free **M0** shared tier → pick a region close to your Railway region → **Create**.
3. **Database Access** → **Add New Database User**:
   - Authentication method: Password.
   - Username + a strong password (avoid `@ : / ?` in the password, or URL-encode them later).
   - Built-in role: **Read and write to any database**.
4. **Network Access** → **Add IP Address** → **Allow Access from Anywhere** → this fills in `0.0.0.0/0`.
   (Railway does not have a fixed egress IP on the free plan, so this is required.)
5. **Database → Connect → Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. **Insert the database name** `myskill` between the host and the `?`:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/myskill?retryWrites=true&w=majority
   ```
   This exact string is your `MONGODB_URI`. Replace `<user>`/`<password>` with the real values.

---

## 2. Backend → Railway

The backend is a plain Express app started with `npm start` (`node src/server.js`).
It reads `process.env.PORT`, so Railway's injected port works automatically — do **not** hardcode a port env var.

1. Go to <https://railway.app> → **New Project** → **Deploy from GitHub repo** → select `kharisazhar/my_skill`.
2. Open the created service → **Settings → Root Directory** → set to `backend`.
   (This makes Railway build and run only the backend folder, using `railway.json` / `Procfile` there.)
3. **Variables** → add:

   | Key              | Value                                                        |
   |------------------|-------------------------------------------------------------|
   | `MONGODB_URI`    | The Atlas URI from step 1 (ending in `/myskill?...`)         |
   | `JWT_SECRET`     | A long random string (see below)                            |
   | `JWT_EXPIRES_IN` | `30d`                                                        |
   | `CORS_ORIGIN`    | Your Vercel web URL, e.g. `https://my-skill.vercel.app`      |

   > `PORT` is injected by Railway automatically — do not set it.
   >
   > Generate a strong `JWT_SECRET` locally:
   > ```bash
   > node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   > ```

   > Tip: you can set `CORS_ORIGIN` after you know the Vercel URL (Section 3), then redeploy.
4. **Deploy.** Railway builds with NIXPACKS and starts `npm start`. Wait for the deploy to go green.
5. **Seed the database once** (populates categories/content/users). Either:
   - Railway dashboard → your service → **Shell** (or the ⋮ menu) → run:
     ```bash
     npm run seed
     ```
   - or locally with the Railway CLI:
     ```bash
     npm i -g @railway/cli
     railway login
     railway link          # pick the project + service
     railway run npm run seed
     ```
   `railway run` injects the service's env vars, so the seed writes to your Atlas cluster.
6. **Copy the public URL.** Railway → service → **Settings → Networking → Generate Domain** if not already present. You'll get something like:
   ```
   https://my-skill-backend-production.up.railway.app
   ```
   This is your **backend URL** — used by both web and mobile. Quick check:
   ```
   https://<backend-url>/api/health
   ```

---

## 3. Web → Vercel

`web/vercel.json` already configures the Vite framework, `dist` output, and a SPA rewrite so client-side routes like `/detail/:slug` don't 404 on refresh.

1. Go to <https://vercel.com> → **Add New → Project** → **Import** `kharisazhar/my_skill`.
2. **Root Directory** → set to `web`.
3. **Framework Preset** → **Vite** (auto-detected from `vercel.json`). Leave build command / output as-is.
4. **Environment Variables** → add:

   | Key            | Value                                                    |
   |----------------|----------------------------------------------------------|
   | `VITE_API_URL` | Your Railway backend URL, e.g. `https://my-skill-backend-production.up.railway.app` |

   > Vite inlines `VITE_*` vars at **build time**, so if you change this later you must **redeploy**.
5. **Deploy.** Note the production URL, e.g. `https://my-skill.vercel.app`.
6. **Back in Railway**, set `CORS_ORIGIN` to this Vercel URL (no trailing slash) and redeploy the backend so the browser isn't blocked by CORS.

---

## 4. Mobile → Expo Go / APK

The mobile app is an Expo (React Native) app. Its API base URL comes from `app.json` → `expo.extra.apiUrl` (falling back to the default in `mobile/src/config.js`).

### A. Local development with Expo Go

1. In `mobile/`:
   ```bash
   npm install
   npx expo start
   ```
2. Scan the QR code with the **Expo Go** app on your phone.
3. Point the app at a reachable backend by setting `expo.extra.apiUrl` in `mobile/app.json`:
   - **Against your local backend:** use your computer's **LAN IP** and port `5050`, e.g.
     `http://192.168.1.10:5050` (do not use `localhost` — the phone can't reach it).
     Find your IP: `ipconfig getifaddr en0` (macOS Wi-Fi).
   - **Against the deployed backend:** use the Railway URL, e.g.
     `https://my-skill-backend-production.up.railway.app`.
   - After editing `app.json`, restart `expo start`.

### B. Shareable APK with EAS Build

`mobile/eas.json` defines a `preview` profile that outputs an installable **APK** (`buildType: apk`, `distribution: internal`).

1. Install and log in:
   ```bash
   npm i -g eas-cli
   eas login
   ```
2. **Set the production API URL first.** In `mobile/app.json`, set:
   ```json
   "extra": { "apiUrl": "https://my-skill-backend-production.up.railway.app" }
   ```
   (Use the real Railway URL. This is baked into the build.)
3. From `mobile/`, build:
   ```bash
   eas build -p android --profile preview
   ```
   The first run will prompt to create an EAS project and generate an Android keystore (accept the defaults).
4. When the build finishes, EAS prints a URL to download the `.apk`. Share that link, or run
   `eas build:list` to find it again. Install the APK on any Android device (allow "install from unknown sources").

> The `production` profile is left empty for now — configure it later for a Play Store `.aab` (App Bundle) release.

---

## Local run note (macOS)

- The backend listens on **port 5050 locally**, because macOS **AirPlay Receiver** occupies port 5000.
  (Set `PORT=5050` in `backend/.env`; server code falls back to 5000 only if unset.)
  You can also disable AirPlay Receiver in **System Settings → General → AirDrop & Handoff**.
- You can run against a **local MongoDB** instead of Atlas by setting in `backend/.env`:
  ```
  MONGODB_URI=mongodb://127.0.0.1:27017/myskill
  ```
- Typical local URLs:
  - Backend API: `http://localhost:5050`
  - Web (Vite dev): `http://localhost:5173`

---

## Environment variables reference

### Backend (`backend/.env` locally; Railway Variables in prod)
| Key              | Example / Notes                                              |
|------------------|-------------------------------------------------------------|
| `MONGODB_URI`    | `mongodb+srv://.../myskill?...` (Atlas) or `mongodb://127.0.0.1:27017/myskill` (local) |
| `JWT_SECRET`     | Long random hex string                                      |
| `JWT_EXPIRES_IN` | `30d`                                                       |
| `CORS_ORIGIN`    | The Vercel web URL (prod) / `http://localhost:5173` (local) |
| `PORT`           | `5050` locally; auto-injected by Railway in prod            |

### Web (`web/.env` locally; Vercel Env Vars in prod)
| Key            | Example / Notes                                          |
|----------------|----------------------------------------------------------|
| `VITE_API_URL` | Railway backend URL (prod) / `http://localhost:5050` (local). Build-time only. |

### Mobile (`mobile/app.json` → `expo.extra.apiUrl`)
| Key      | Example / Notes                                                     |
|----------|--------------------------------------------------------------------|
| `apiUrl` | Railway URL, or `http://<LAN-IP>:5050` for local dev on a device.  |
