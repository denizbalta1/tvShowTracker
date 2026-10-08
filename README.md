# TV Show Tracker

A social diary for TV, in the spirit of Letterboxd but built around seasons and
episodes: track where you are in a show, rate and review it, and see what your
friends are watching.

```
web/   React 18 + Vite + Tailwind/DaisyUI
api/   FastAPI + SQLAlchemy + Alembic
```

Postgres and Redis run in Docker for local development; the web and api apps
run directly on your machine.

## Requirements

- Node 24
- Python 3.13
- Docker (OrbStack or Docker Desktop)

## First-time setup

```bash
git clone https://github.com/baltadeniz/tvShowTracker.git
cd tvShowTracker

# Database and cache
docker compose up -d

# API
cd api
cp .env.example .env
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
alembic upgrade head          # creates the tables
cd ..

# Web
cd web
npm install
cd ..

# Git hooks (lint/format on every commit)
pre-commit install
```

## Running it

Two terminals:

```bash
# Terminal 1: API on http://localhost:8000 (docs at /docs)
cd api
source .venv/bin/activate
uvicorn main:app --reload
```

```bash
# Terminal 2: web on http://localhost:5173
cd web
npm start
```

Docker keeps running in the background. Stop it with `docker compose stop`.

## Linting and formatting

Pre-commit runs these automatically on staged files. To run them by hand:

| | Check | Fix |
|---|---|---|
| web | `npm run lint` and `npm run format:check` | `npm run format` |
| api | `ruff check .` and `ruff format --check .` | `ruff check --fix .` and `ruff format .` |
| all | `pre-commit run --all-files` | |

CI runs the same checks on every pull request, plus the migration checks below.

## Database

Local Postgres is published on **port 5433**, not the default 5432, so it
doesn't clash with a Postgres installed on the host. The connection string
lives in `api/.env`.

### Changing the schema

Never change tables by hand. Change `api/models.py`, then:

```bash
cd api
alembic revision --autogenerate -m "short description"   # writes a migration file
# read the new file in migrations/versions/ before going further
alembic upgrade head                                     # applies it
```

Commit the model change and the migration file together.

Useful commands:

| Command | What it does |
|---|---|
| `alembic current` | which migration the database is at |
| `alembic history` | all migrations, newest first |
| `alembic check` | are `models.py` and the database in sync? (read-only) |
| `alembic downgrade -1` | undo the last migration (**deletes** what it created) |

A migration that has been pushed or applied somewhere else must not be edited
or deleted. Fix mistakes with a new migration.

### Looking inside the database

```bash
docker compose exec db psql -U tv -d tvtracker
```

Inside psql: `\dt` lists tables, `\d shows` describes one, `\q` quits.

### Resetting it

```bash
docker compose down -v        # ⚠️ deletes ALL local data
docker compose up -d
cd api && alembic upgrade head
```

`docker compose down` without `-v` only stops the containers; your data stays.

## Git workflow

- One branch per task, merged into `main` through a pull request.
- Merge with **Create a merge commit**. No rebasing.
- `main` only accepts PRs with green CI.
- Commit messages: `type(scope): what changed`, e.g. `feat(api): add show search`.
  Types: `feat`, `fix`, `chore`, `refactor`, `style`, `docs`, `test`, `ci`.

## Roadmap

Phase 0 (foundations) is done. Next up is Phase 1: the show catalog from TMDB.
