# E-Commerce API + Mobile Store

Backend API (Node.js + Express + PostgreSQL) and frontend (React + Vite) for a simple e-commerce store.

## Project structure

- **`src/`** – Backend (Express API, products & brands, health)
- **`client/`** – Frontend (React, Vite, Tailwind) – store + admin
- **`sql/`** – Database schema and migrations

## Prerequisites

- Node.js 18+
- PostgreSQL
- (Optional) npm or pnpm

## Quick start

### 1. Backend

```bash
# Install dependencies
npm install

# Configure environment (copy and edit)
cp sql/.env.example .env
# Edit .env with your DB_HOST, DB_USER, DB_PASSWORD, DB_NAME

# Create DB and run schema (see sql/README.md)
# Then start the server
npm run dev
```

Backend runs at: **http://localhost:4000**

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

**Important:** Start the backend before the frontend.

## API overview

| Method | Path                            | Description           |
| ------ | ------------------------------- | --------------------- |
| GET    | `/api/health`                   | API health            |
| GET    | `/api/db-check`                 | DB connection check   |
| GET    | `/api/products?limit=10&page=1` | List products (admin) |
| GET    | `/api/products/:id`             | Get product by id     |
| POST   | `/api/products`                 | Create product        |
| PUT    | `/api/products/:id`             | Update product        |
| DELETE | `/api/products/:id`             | Soft delete product   |
| GET    | `/api/public/products`          | Public product list   |
| GET    | `/api/public/products/:id`      | Public product by id  |
| GET    | `/api/brands`                   | List brands (admin)   |
| GET    | `/api/public/brands`            | Public brands         |

## Database

- See **`sql/README.md`** for schema and migrations.
- Optional: `npm run fix:brands-logo` to alter `brands.logo_url` to TEXT if needed.

## License

ISC
