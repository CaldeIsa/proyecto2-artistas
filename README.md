
# Proyecto 2 — Arte (Login → Menú → Pinturas/Museos/Pintores)

- Login con sesiones (MongoStore) y JWT.
- Menú principal y vistas de **Pinturas**, **Museos**, **Pintores**.
- CRUD diferido (add/delete) via RabbitMQ (enqueue + apply-updates).
- Consultas directas a MongoDB (queries).
- Seed con 6 museos, 6 pintores y 6 pinturas.

## Endpoints
- Auth: `/.netlify/functions/auth/auth/register`, `/.netlify/functions/auth/auth/login`, `/.netlify/functions/auth/auth/me`
- Queries: 
  - `/.netlify/functions/queries/api/museums`
  - `/.netlify/functions/queries/api/painters`
  - `/.netlify/functions/queries/api/paintings`
- Cola:
  - `POST /.netlify/functions/enqueue`
  - `POST /.netlify/functions/apply-updates`

## Semilla
`GET /.netlify/functions/seed` → crea 6 museos, 6 pintores, 6 pinturas.
