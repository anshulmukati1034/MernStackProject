# Multivendor Marketplace - Backend

This is a minimal Express + MongoDB backend for a multivendor marketplace.

Setup:

1. Copy `.env.example` to `.env` and set values.
2. Run `npm install`.
3. Start with `npm run dev` (requires `nodemon`) or `npm start`.

Endpoints:
- `POST /api/auth/register` - register user (body: name,email,password,role,vendorName)
- `POST /api/auth/login` - login (email,password)
- `GET /api/products` - list products
- `POST /api/products` - create product (vendor only)
- `POST /api/orders` - create order (buyer only)

This is     a scaffold for development and demonstration.
