# E-commerce Backend (Express + MongoDB)

## Setup
1. Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.
2. `npm install`
3. `npm run seed` (optional - seeds sample products)
4. `npm run dev` (requires nodemon) or `npm start`

## API
- POST /api/auth/register  { name, email, password } -> { token, user }
- POST /api/auth/login     { email, password } -> { token, user }
- GET  /api/products       -> list products (q query supported)
- GET  /api/products/:id   -> product details
- POST /api/products       -> create product (requires Authorization: Bearer TOKEN)

Use the seeded user flow by registering via /api/auth/register.
