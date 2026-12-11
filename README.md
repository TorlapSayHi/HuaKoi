# HuaKoi — Huawei Health Desktop Dashboard

Desktop web dashboard built with **Angular** (`frontend`) and **NestJS** (`backend`) to authenticate via **Huawei OAuth 2.0** and display live fitness, heart rate, sleep, and workout route/pace analytics from **Huawei Health Kit Cloud REST API v2**.

## Project Structure

```text
HuaKoi/
├── frontend/                           # Angular 20 Dark-Mode Desktop UI + Leaflet
├── backend/                            # NestJS 12 Stateless Huawei Health API Proxy
├── .env                                # Local environment variables
├── .env.example                        # Environment template
├── Taskfile.yml                        # Task runner commands
├── huawei-developer-console-guide.md   # Huawei Developer Console & manual reference
└── README.md
```

## Prerequisites

1. **Node.js** (`v24+`) and **Task** (`task --version`)
2. A Huawei Developer Project with **Health Service Kit** applied and an **OAuth 2.0 Client ID / Secret** from `Developer Console > API services > Credentials` (or AppGallery Connect).
3. Configure the OAuth callback URL in Huawei Console to match `.env`:
   `http://localhost:3000/api/auth/callback`

## Setup

1. Fill in your Huawei credentials in `.env`:
   ```env
   HUAWEI_CLIENT_ID=your_client_id
   HUAWEI_CLIENT_SECRET=your_client_secret
   HUAWEI_REDIRECT_URI=http://localhost:3000/api/auth/callback
   ```

2. Install dependencies (if not already installed):
   ```bash
   task install
   ```

3. Start both Backend (`:3000`) and Frontend (`:4200`):
   ```bash
   task dev
   ```
   Or run individually:
   ```bash
   task dev:backend
   task dev:frontend
   ```

4. Open `http://localhost:4200` in your browser and click **Connect HUAWEI ID**.

## Backend API Endpoints

- `GET /api/ping` — Health check
- `GET /api/auth/status` — OAuth configuration & session status
- `GET /api/auth/login` — Redirects to Huawei OAuth 2.0 authorize page
- `GET /api/auth/callback` — Exchanges code for token and sets HTTP-only cookies
- `POST /api/auth/refresh` — Refreshes access token
- `POST /api/auth/logout` — Clears session cookies
- `GET /api/health/overview?date=YYYY-MM-DD` — Daily steps, calories, distance, HR, sleep, and recent workouts
- `GET /api/health/workouts?startTime=&endTime=` — Workout list (default: last 30 days)
- `GET /api/health/workouts/:id?startTime=&endTime=` — Workout detail, GPS route, pace splits, HR/cadence/speed series
- `GET /api/health/heart-rate?date=YYYY-MM-DD` — 24h heart rate timeline
- `GET /api/health/sleep?date=YYYY-MM-DD` — Sleep stages and duration

## Notes on Huawei Individual Accounts

- This app is **stateless** and uses **no hardcoded mock/fallback data**. If `.env` keys are missing, or if Huawei returns `403` for a scope not granted to an `Individual` developer account, the UI explicitly displays the missing configuration or unavailable scope state.
