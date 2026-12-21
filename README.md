# CineVerse

*Your universe of movies & TV.* A MERN app for discovering movies and TV series.

**Features**
- Browse trending, popular, top-rated, now-playing and upcoming titles, filter by genre and sort
- Detail pages with trailers, cast, seasons, image galleries, key facts and **where to watch** (per country)
- Search movies, TV series and people (press <kbd>/</kbd> anywhere to jump to search)
- Accounts with favorites and reviews; recently viewed titles on the home page
- Dark/light theme, responsive from phones to ultra-wide monitors, installable as a PWA

The app name and tagline live in `client/src/configs/brand.config.js`; the logo is `client/public/favicon.svg`. Movie data comes from [TMDB](https://www.themoviedb.org/).

| | |
|---|---|
| **Client** | React 19, Vite, MUI 9, Redux Toolkit, React Router 7, Swiper |
| **Server** | Node.js, Express 5, MongoDB (Mongoose 9), JWT auth |
| **Hosting** | Render (single web service, see `render.yaml`) |

## Project layout

```
client/   React app (Vite). `npm run build` outputs client/dist
server/   Express API at /api/v1. In production it also serves client/dist
render.yaml  Render Blueprint
```

## Run locally

Requirements: Node.js 20.19+ (22 or 24 recommended), a MongoDB database (e.g. a free MongoDB Atlas cluster) and a TMDB API key.

```bash
cp server/.env.example server/.env    # then fill in the values
npm run install:all                   # installs server + client dependencies

npm run dev:server                    # API on http://localhost:5000 (auto-restarts on change)
npm run dev:client                    # app on http://localhost:3000 (proxies /api to :5000)
```

To try the production setup locally: `npm run build` then `npm start`, and open http://localhost:5000.

### Environment variables (`server/.env`)

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URL` | yes | MongoDB connection string |
| `TOKEN_SECRET` | yes | Long random string used to sign login tokens |
| `TMDB_KEY` | yes | TMDB v3 API key **or** v4 API Read Access Token |
| `TMDB_BASE_URL` | no | Defaults to `https://api.themoviedb.org/3/` |
| `TOKEN_EXPIRES_IN` | no | Login lifetime, default `7d` |
| `CORS_ORIGIN` | no | Comma-separated allowed origins (only needed if the client is hosted elsewhere) |
| `PORT` | no | Defaults to `5000` (Render sets this automatically) |

## Deploy to Render

1. Push this repository to GitHub/GitLab.
2. In MongoDB Atlas → *Network Access*, allow connections from `0.0.0.0/0` (Render's free instances don't have fixed IPs).
3. In Render: **New → Blueprint**, pick the repository. Render reads `render.yaml`.
4. When prompted, enter `MONGODB_URL` and `TMDB_KEY`. `TOKEN_SECRET` is generated for you.
5. Deploy. The app is served at `https://<service-name>.onrender.com`, with the API under `/api/v1` and a health check at `/api/v1/health`.

Prefer setting it up by hand? Create a **Web Service** with root directory = repository root, build command `npm run build`, start command `npm start`, health check path `/api/v1/health`, and the environment variables above.

> Free Render instances sleep after ~15 minutes without traffic, so the first request after that takes a few seconds while the service wakes up.

### Optional: client as a separate Static Site

The default single service is simplest. If you'd rather host the client separately, create a Render **Static Site** with root directory `client`, build command `npm install && npm run build`, publish directory `dist`, a rewrite rule `/* → /index.html`, and the env var `VITE_API_URL=https://<your-api>.onrender.com/api/v1`. Then set `CORS_ORIGIN` on the API to the static site's URL.

## API overview

All routes are under `/api/v1`. Routes marked 🔒 need an `Authorization: Bearer <token>` header.

| Method | Route | |
|---|---|---|
| GET | `/{movie\|tv}/{trending\|popular\|top_rated\|now_playing\|upcoming\|on_the_air\|airing_today}?page=` | Lists |
| GET | `/{movie\|tv}/genres` | Genres |
| GET | `/{movie\|tv}/discover?genre=&sort={popular\|top_rated\|newest}&page=` | Filter by genre |
| GET | `/{movie\|tv\|people}/search?query=&page=` | Search |
| GET | `/{movie\|tv}/detail/:id` | Details, credits, videos, images, watch providers, recommendations, reviews |
| GET | `/person/:id`, `/person/:id/medias` | Person details and credits |
| POST | `/user/signup`, `/user/signin` | Auth (rate limited) |
| GET 🔒 | `/user/info` | Current user |
| PUT 🔒 | `/user/update-password` | Change password |
| GET/POST 🔒 | `/user/favorites` | List / add favorites |
| DELETE 🔒 | `/user/favorites/:id` | Remove favorite |
| GET/POST 🔒 | `/reviews` | Your reviews / post a review |
| DELETE 🔒 | `/reviews/:id` | Delete your review |
| GET | `/health` | Health check |

---

This product uses the TMDB API but is not endorsed or certified by TMDB.
