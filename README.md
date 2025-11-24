# LoomAura MERN Stack

LoomAura is now a full-stack ecommerce experience built with **React + Vite** on the client and an **Express + MongoDB** API on the server. The frontend consumes the API for catalog, cart, wishlist, and admin product management.

## Project structure

```
.
├── env.example                 # Frontend environment template
├── package.json                # Vite/React app
├── server/
│   ├── env.example             # Backend environment template
│   ├── package.json            # Express API
│   └── src/...
└── src/                        # React source
```

## Prerequisites

- Node.js 18+
- MongoDB instance (local or Atlas)

## Backend setup

```bash
cd server
cp env.example .env          # Update MONGODB_URI if needed
npm install
npm run dev                  # starts Express on http://localhost:5000
```

The server seeds a starter catalog automatically the first time it connects to MongoDB.

## Frontend setup

```bash
cp env.example .env          # optional: override VITE_API_URL
npm install
npm run dev                  # starts Vite on http://localhost:5173
```

The frontend expects `VITE_API_URL` to point at the Express server (defaults to `http://localhost:5000/api`).

## Available API routes

- `GET /api/products` – list products (supports `category`, `limit`, `search`)
- `GET /api/products/category/:slug/:legacyId` – fetch one product by storefront URL
- `POST /api/products` – add product (used by admin screen)
- `PATCH /api/products/:id` / `DELETE /api/products/:id`
- `GET|POST|PATCH|DELETE /api/cart` – cart for a demo `userId`
- `GET|POST|DELETE /api/wishlist` – wishlist for a demo `userId`

## Frontend highlights

- Catalog data is provided via `CatalogContext`
- Category pages and home sections are populated from the API
- Product detail, cart, wishlist, and admin CRUD flows read/write to MongoDB through the API

## Next steps

- Connect real authentication and multi-user carts
- Add checkout/payment integration
- Harden admin workflows (edit, bulk upload, analytics)
