# Instant Food Delivery Backend

This backend is built with **Node.js + Express + PostgreSQL** and provides APIs for:
- Menu management
- Creating customer orders
- Viewing orders

## 1) Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend/`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=fooddelivery
```

## 2) Initialize database

Run the SQL in `db/init.sql` against your PostgreSQL database.

Example:

```bash
psql -U postgres -d fooddelivery -f db/init.sql
```

## 3) Start server

```bash
npm run dev
```

or

```bash
npm start
```

Server runs on `http://localhost:5000` by default.

## API Endpoints

### Health
- `GET /api/health`

### Menu
- `GET /api/menu`
- `GET /api/menu/:id`
- `POST /api/menu`

Example body:
```json
{
  "name": "Kachori",
  "description": "Spicy stuffed snack",
  "price": 30,
  "image": "/images/kachori.jpg"
}
```

### Orders
- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`

Example create order body:
```json
{
  "customerName": "Rahul Sharma",
  "phone": "9876543210",
  "address": "Pune, Maharashtra",
  "items": [
    { "menuId": 1, "quantity": 2 },
    { "menuId": 2, "quantity": 1 }
  ]
}
```

## Suggested next steps
- Add JWT authentication for user/admin routes.
- Add order status update endpoint (`PREPARING`, `OUT_FOR_DELIVERY`, `DELIVERED`).
- Integrate payment gateway webhook.
