# Eterazama API (Pasajes)

## Stack
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT + bcrypt
- CORS, dotenv, helmet
- Swagger UI

## Configuración
1. Copia `.env.example` a `.env` y completa valores.
2. Instala dependencias: `npm install`
3. Levanta: `npm run dev`
4. Crea un admin (una vez): `npm run seed:admin -- admin@eterazama.com superseguro123`

## Endpoints
- Health: `GET /api/health`
- Docs: `GET /api/docs`

Auth:
- `POST /api/auth/register` – público (admin con token puede crear secretary/admin pasando `role`)
- `POST /api/auth/login`

Users:
- `GET /api/users` (admin)

Trips:
- `GET /api/trips?origin=&destination=&date=YYYY-MM-DD&page=1&limit=10`
- `POST /api/trips` (admin/secretary)
- `PUT /api/trips/:id` (admin/secretary)
- `DELETE /api/trips/:id` (admin)

Bookings:
- `POST /api/bookings` { trip, seats } (user/secretary/admin)
- `GET /api/bookings/my` (user/secretary/admin)
- `GET /api/bookings` (admin/secretary)
- `PUT /api/bookings/:id/cancel` (dueño/admin/secretary)

## Postman
Importa `postman/Eterazama.postman_collection.json` y ejecuta el flujo sugerido.
