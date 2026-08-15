# My Skill — Backend API

Express + MongoDB (Atlas) REST API for the **My Skill** SMK vocational content platform.
Handles auth (register/login with JWT + bcrypt), protected content browsing with
search & category filters, and per-user bookmarks.

## Tech

- Node.js 18+ (use `nvm use 20`)
- Express 4
- MongoDB Atlas + Mongoose 8
- Auth: JSON Web Tokens + bcryptjs

## Setup

```bash
cd backend
nvm use 20            # this machine defaults to Node 14 — switch first
npm install
cp env.example .env   # then paste your MongoDB Atlas URI + a JWT secret
npm run seed          # loads 9 sample contents + a demo user
npm run dev           # starts on http://localhost:5000
```

### MongoDB Atlas (free tier)

1. Create a free cluster at https://www.mongodb.com/atlas.
2. Database Access → add a user (username + password).
3. Network Access → allow your IP (or `0.0.0.0/0` for development).
4. Connect → Drivers → copy the `mongodb+srv://...` string into `MONGODB_URI` in `.env`.

### Demo credentials (after `npm run seed`)

```
email:    demo@myskill.id
password: password123
```

## API

Base URL: `http://localhost:5000`

### Auth — `/api/auth`

| Method | Path         | Body                          | Auth | Description                    |
| ------ | ------------ | ----------------------------- | ---- | ------------------------------ |
| POST   | `/register`  | `{ name, email, password }`   | —    | Create account, returns token  |
| POST   | `/login`     | `{ email, password }`         | —    | Log in, returns token          |
| GET    | `/me`        | —                             | ✅   | Current user profile           |

Auth responses: `{ token, user: { id, name, email, bookmarks, createdAt } }`.

### Contents — `/api/contents` (all protected)

| Method | Path                | Query                     | Description                          |
| ------ | ------------------- | ------------------------- | ------------------------------------ |
| GET    | `/`                 | `q`, `category`, `type`   | List content (search + filter)       |
| GET    | `/categories`       | —                         | `["Semua","Otomotif","Rumah","Kerajinan"]` |
| GET    | `/:idOrSlug`        | —                         | Single content by id or slug         |

- `q` — case-insensitive search over title / excerpt / author / tags.
- `category` — `Otomotif` \| `Rumah` \| `Kerajinan` (or `Semua` / omit for all).
- `type` — `article` \| `video`.

### Bookmarks — `/api/bookmarks` (all protected)

| Method | Path                        | Description                          |
| ------ | --------------------------- | ------------------------------------ |
| GET    | `/`                         | Current user's saved content         |
| POST   | `/:contentId/toggle`        | Add/remove a content from bookmarks  |

### Auth header

Protected routes require:

```
Authorization: Bearer <token>
```

## Quick smoke test (curl)

```bash
# register
curl -s -X POST localhost:5000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"name":"Andi","email":"andi@mail.com","password":"password123"}'

# login -> copy the token
TOKEN=$(curl -s -X POST localhost:5000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"demo@myskill.id","password":"password123"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

# list Otomotif content
curl -s "localhost:5000/api/contents?category=Otomotif" -H "Authorization: Bearer $TOKEN"
```

## Project structure

```
backend/
├── env.example
├── package.json
└── src/
    ├── server.js            # app entry + route mounting
    ├── config/db.js         # Mongoose connection
    ├── models/              # User, Content
    ├── middleware/          # auth (JWT), error handlers
    ├── controllers/         # auth, content, bookmark logic
    ├── routes/              # /auth, /contents, /bookmarks
    ├── data/contents.js     # seed content
    └── seed/seed.js         # DB seeder
```
