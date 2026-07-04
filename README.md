# CourtIQ AI — Research Landing Page

A validation landing page for **CourtIQ AI**, an AI tennis coach concept. This
site collects research survey responses from players, coaches, and club/academy
owners before the product is built.

**Stack:** React + Vite frontend, a small Express API, and Postgres for
storage. One Node server serves both the built frontend and the API, so it
deploys to Render as a single Web Service.

## Project structure

```
courtiq-ai/
├── index.html
├── package.json
├── vite.config.js               # Includes a dev-only proxy to the API
├── .env.example                 # Copy to .env for local dev
├── server/                      # Express API + static file server
│   ├── index.js                 # Entry point: starts DB + serves API + dist/
│   ├── db.js                    # Postgres connection + table setup
│   └── routes.js                # /api routes (submit, read, export, clear)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                 # Design tokens, resets, shared utilities
    ├── data/
    │   └── surveySchemas.js      # Field definitions for all 3 surveys
    ├── utils/
    │   ├── storage.js            # fetch() wrapper around the /api routes
    │   └── csvExport.js          # Converts API responses into a CSV download
    └── components/
        ├── Header.jsx / .css
        ├── Hero.jsx / .css
        ├── ProblemSection.jsx / .css
        ├── SolutionSection.jsx / .css
        ├── HowItWorks.jsx / .css
        ├── SurveySection.jsx / .css
        ├── SurveyCard.jsx / .css
        ├── SurveyForm.jsx / .css      # Generic renderer driven by surveySchemas.js
        ├── WaitlistSection.jsx / .css
        ├── WaitlistForm.jsx / .css
        ├── Footer.jsx / .css
        └── AdminPanel.jsx / .css      # Admin-key gated: view counts, export/clear CSV
```

## How data is stored

Every survey submission and waitlist signup is written straight to Postgres
via the Express API — not to the browser. That means:

- Responses from **any visitor, on any device**, all land in the same
  database, viewable from wherever you open the admin panel.
- There are four tables: `player_responses`, `coach_responses`,
  `club_responses`, and `waitlist`. Survey answers are stored as JSON per row
  (`data` column) so adding/removing questions later doesn't require a
  database migration.
- Reading, exporting, or clearing responses requires an **admin key** (see
  below) — anyone can submit a survey, but only you can view the results.

## Admin panel

Click **"Response data"** in the site footer. You'll be asked for the admin
key (whatever you set as `ADMIN_KEY`, see below) before you can see counts,
export CSVs, or clear a dataset.

## Environment variables

| Variable       | Required | Description                                                                 |
|-----------------|----------|-------------------------------------------------------------------------------|
| `DATABASE_URL`  | Yes      | Postgres connection string.                                                    |
| `ADMIN_KEY`     | Yes      | Secret required to view/export/clear responses. Make it long and random.      |
| `PORT`          | No       | Defaults to `3001` locally. Render sets this automatically in production.     |

Copy `.env.example` to `.env` for local development:

```bash
cp .env.example .env
```

## Running locally

Requires Node.js 18+ and a Postgres database (local install, Docker, or a
free hosted instance — anything with a connection string works).

```bash
# 1. Install dependencies
npm install

# 2. Set up your .env (see above) with a real DATABASE_URL and ADMIN_KEY

# 3. Start the backend (creates tables automatically on first run)
npm run server

# 4. In a second terminal, start the frontend dev server
npm run dev
```

Open `http://localhost:5173` — the Vite dev server proxies `/api` calls to
the backend on port 3001, so both need to be running.

To test the full production build locally (single server, no proxy):

```bash
npm run build
npm run start
```

Then open `http://localhost:3001`.

## Deploying on Render

You'll need two things on Render: a **Postgres** database and a **Web
Service** for the app.

### 1. Create the database

1. In Render, click **New +** → **PostgreSQL**.
2. Give it a name (e.g. `courtiq-db`) and create it.
3. Once it's provisioned, copy the **Internal Database URL** shown on its
   page — you'll use this in step 2.

### 2. Create the web service

1. Push this project to a GitHub (or GitLab) repository.
2. In Render, click **New +** → **Web Service**.
3. Connect the repository.
4. Use these settings:
   - **Build command:** `npm install && npm run build`
   - **Start command:** `npm run start`
5. Under **Environment**, add:
   - `DATABASE_URL` → the Internal Database URL from step 1
   - `ADMIN_KEY` → a long random string of your choosing
6. Click **Create Web Service**. Render will build, start the server, and
   the app will create its own database tables automatically on first boot.

Your site (and its `/api` routes) will be live at the URL Render gives you.
Every future push to your default branch redeploys automatically.

## Customizing survey questions

All survey questions live in `src/data/surveySchemas.js` as plain arrays of
field objects (`text`, `email`, `number`, `textarea`, `select`, `radio`,
`checkbox-group`, `scale`). Add, remove, or reorder fields there — the form
UI, validation, conditional show/hide logic (`condition`), and storage all
read from this file, so you rarely need to touch `SurveyForm.jsx` or the
server routes.
# CourtIQ
