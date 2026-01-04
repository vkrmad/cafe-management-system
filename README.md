# Cafe Management System

A full-stack cafe management system with menu management, orders, invoicing, and third-party delivery platform integration (Swiggy, Zomato, Magicpin).

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript + PostgreSQL + Prisma
- **Auth**: JWT with bcrypt

## Features

- User authentication (Admin/Staff roles)
- Menu management (CRUD operations)
- Order management (Dine-in, Takeaway, Online)
- Invoice generation with GST calculations
- PDF invoice downloads
- Platform integration webhooks (Swiggy, Zomato, Magicpin)
- Real-time order updates
- Bright, colorful UI

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` file:
```
DATABASE_URL="postgresql://user:password@localhost:5432/cafe_db"
JWT_SECRET="your-secret-key-change-this"
PORT=5000
```

4. Set up database:
```bash
npx prisma generate
npx prisma migrate dev
```

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Auth Routes (`/api/auth`)
- `POST /register` - Register user
- `POST /login` - Login (returns JWT)
- `GET /me` - Get current user

### Menu Routes (`/api/menu`)
- `GET /` - Get all items
- `GET /:id` - Get one item
- `POST /` - Create item (admin)
- `PUT /:id` - Update item (admin)
- `DELETE /:id` - Delete item (admin)
- `PATCH /:id/toggle` - Toggle availability

### Order Routes (`/api/orders`)
- `GET /` - Get all orders (with filters)
- `GET /:id` - Get one order
- `POST /` - Create order
- `PATCH /:id/status` - Update status
- `DELETE /:id` - Cancel order

### Invoice Routes (`/api/invoices`)
- `GET /` - Get all invoices
- `GET /:id` - Get one invoice
- `POST /generate` - Generate invoice from order
- `GET /:id/pdf` - Download PDF

### Integration Routes (`/api/integrations`)
- `POST /swiggy/webhook` - Receive Swiggy orders
- `POST /zomato/webhook` - Receive Zomato orders
- `POST /magicpin/webhook` - Receive Magicpin orders
- `GET /platform-orders` - Get all platform orders
- `PATCH /platform-orders/:id/accept` - Accept order
- `PATCH /platform-orders/:id/reject` - Reject order

## Webhook Testing

Test platform webhooks with the following payload format:

```json
{
  "order_id": "SWG123456",
  "items": [
    {"name": "Cappuccino", "quantity": 2, "price": 120},
    {"name": "Sandwich", "quantity": 1, "price": 150}
  ],
  "customer": {
    "name": "John Doe",
    "phone": "+919876543210"
  },
  "delivery_address": "123 Main St, City",
  "total_amount": 390
}
```

## Color Scheme

- Primary: #FF6B35 (Bright Orange)
- Secondary: #06FFA5 (Fresh Green)
- Accent: #FF006E (Hot Pink)
- Warning: #FFD23F (Sunny Yellow)
- Success: #10B981 (Bright Green)
- Danger: #EF4444 (Bright Red)

## License

ISC

