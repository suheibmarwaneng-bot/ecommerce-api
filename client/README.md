# Mobile Store – Frontend

Modern React + Vite frontend for the E-Commerce API: **customer store** and **admin** (no backend changes).

## Features

### Customer Store 🛍️

- Brand listing then products by brand (Samsung, Apple, Honor, Huawei, etc.)
- Product details, search, and sorting
- Shopping cart with localStorage
- Checkout flow (demo – frontend only)
- Responsive, English UI

### Admin 📦

- Product management (CRUD)
- Brand management
- Stats, filtering, sorting, pagination
- Polished UI

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons
- **localStorage** for cart persistence

## Setup & Installation

### 1. Install Dependencies

```bash
cd client
npm install
```

### 2. Start Backend Server

**Important:** The backend must be running first!

From the project root:

```bash
npm run dev
```

Backend runs on: `http://localhost:4000`

### 3. Start Frontend Development Server

From the `client` directory:

```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

## Project Structure

```
client/
├── src/
│   ├── components/      # Reusable components
│   │   ├── ProductCard.jsx
│   │   ├── ProductModal.jsx
│   │   ├── ProductTable.jsx
│   │   ├── ConfirmModal.jsx
│   │   ├── Toast.jsx
│   │   └── Spinner.jsx
│   ├── pages/           # Page components
│   │   ├── Shop.jsx              # Customer store
│   │   ├── ShopProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Products.jsx          # Admin products
│   │   ├── ProductDetails.jsx
│   │   └── Health.jsx
│   ├── services/       # API client
│   │   └── api.js
│   ├── utils/          # Utilities
│   │   └── cart.js      # Cart management
│   ├── styles/          # CSS files
│   ├── App.jsx          # Main app with routing
│   └── main.jsx         # Entry point
├── package.json
├── vite.config.js       # Vite config with proxy
└── tailwind.config.js
```

## Routes

### Customer Routes

- `/` or `/shop` - Product listing
- `/shop/product/:id` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout form

### Admin Routes

- `/admin` - Products management
- `/admin/brands` - Brands management
- `/admin/products/:id` - Product details (admin view)
- `/admin/health` - System health check

**Links:** The navbar shows **Store** (customer) and **Admin** (admin). From the store you can open **Admin**; from admin you can open **Store**. The word "Dashboard" is not used.

## Environment (Frontend Only)

- **API Base URL:** Optional. Set `VITE_API_BASE_URL` in a `.env` file (e.g. `VITE_API_BASE_URL=http://localhost:4000`) to point the frontend at the backend. If unset, the dev server uses the Vite proxy below (relative `/api` paths).
- See `.env.example` in `client/` for a template.

## API Proxy

Vite is configured to proxy `/api` requests to `http://localhost:4000`, so you can use relative paths:

```javascript
fetch("/api/products"); // → http://localhost:4000/api/products
```

## Cart System

The cart uses `localStorage` to persist items:

- Cart persists across page refreshes
- Cart updates trigger custom events
- Cart count shown in navbar badge

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Important Notes

⚠️ **Backend must be running before starting the frontend**

⚠️ **No backend files were modified** - All changes are frontend-only

⚠️ **Checkout is demo-only** - No actual orders are created in the backend
