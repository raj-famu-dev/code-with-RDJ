# FastAPI Study API

A small authenticated REST API for creating and managing personal study items.

## Features

- Email/password registration and login
- JWT bearer authentication
- Per-user study item CRUD
- SQLite for local development
- SQLAlchemy 2 database models
- Subject and status filtering
- Docker and Docker Compose support
- Automatic interactive OpenAPI documentation
- pytest API tests

## Run locally

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e ".[test]"
cp .env.example .env
uvicorn app.main:app --reload
```

Open:

- API docs: http://127.0.0.1:8000/docs
- Health: http://127.0.0.1:8000/health

Set `SECRET_KEY` to a strong random value outside local development. Replace `DATABASE_URL` with a PostgreSQL URL for PostgreSQL deployments.

## Docker

```bash
SECRET_KEY="$(python3 -c 'import secrets; print(secrets.token_urlsafe(48))')" docker compose up --build
```

The SQLite database is stored in a named Docker volume.

## Test

```bash
python -m pip install -e ".[test]"
python -m pytest -q
```

## API outline

| Method | Endpoint | Authentication |
|---|---|---|
| `GET` | `/health` | No |
| `POST` | `/auth/register` | No |
| `POST` | `/auth/login` | No |
| `GET` | `/users/me` | Bearer token |
| `POST` | `/items` | Bearer token |
| `GET` | `/items` | Bearer token |
| `GET` | `/items/{id}` | Bearer token |
| `PATCH` | `/items/{id}` | Bearer token |
| `DELETE` | `/items/{id}` | Bearer token |
