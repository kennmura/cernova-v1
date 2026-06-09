# Cernova

Cernova is a credibility-first talent discovery MVP for Boston finance students and professionals.

This project is a vanilla HTML/CSS/JavaScript frontend served by a small Node.js backend. It is not an Express app. The backend uses Node's built-in `http` module, serves the static files, exposes MVP API routes, and stores local development data in `data/cernova.json`.

## Run Locally

```bash
npm install
npm start
```

Open:

```text
http://localhost:3000
```

To use another port:

```bash
PORT=3001 npm start
```

On PowerShell:

```powershell
$env:PORT="3001"
npm start
```

## Data

The backend seeds demo data automatically when no local database file exists.

- Local database: `data/cernova.json`
- Git placeholder: `data/.gitkeep`
- `data/*.json` is ignored and should not be committed

Delete `data/cernova.json` to reset the local demo database.

## Scripts

```bash
npm start
npm run dev
npm run check
```

`npm run check` syntax-checks the backend and frontend JavaScript.

## API Routes

Core MVP routes:

- `GET /api/health`
- `POST /api/waitlist`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/chats`
- `POST /api/chats`
- `POST /api/chats/:id/applications`
- `GET /api/chats/:id/applicants`
- `PATCH /api/applications/:id`
- `POST /api/watchlist`
- `GET /api/professionals/:id/watchlist`
- `POST /api/notes`
- `POST /api/referrals`
- `POST /api/followups`
- `POST /api/checkins`
- `POST /api/feedback`
- `GET /api/users/:id/notifications`
- `GET /api/students/:id`
- `POST /api/students/:id/verifications/transcript`
- `POST /api/students/:id/projects`
- `POST /api/students/:id/certifications`
- `GET /api/admin/metrics`
- `GET /api/admin/flags`

## Project Tree

```text
cernova/
├── README.md
├── package.json
├── server.js
├── index.html
├── .gitignore
├── css/
│   ├── main.css
│   ├── nav.css
│   ├── landing.css
│   └── app.css
├── js/
│   ├── app.js
│   └── waitlist.js
├── data/
│   └── .gitkeep
└── google-apps-script.gs
```

## Notes

`google-apps-script.gs` is optional and kept only for a future Google Sheets export workflow. The active waitlist flow uses `/api/waitlist`.
