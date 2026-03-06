# Brew & Board — Craft Coffee & Board Games

Production website for **Brew & Board**, a coffee shop and board game café in Austin, TX. Built as the customer-facing layer for their POS system, supporting live menu browsing, online ordering, table reservations, and a staff dashboard.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, featured menu items, how it works, contact info |
| `/menu` | Live menu pulled from POS API (or mock data) with category filters |
| `/order` | Cart → checkout → order confirmation flow (POSTs to orders API) |
| `/reserve` | Table reservation with date/party-size picker and time-slot availability |
| `/staff` | Auth-protected staff dashboard — order queue and table map |

## Tech Stack

- **Next.js 15** (App Router, React 19)
- **Tailwind CSS 4** for styling
- **Framer Motion** for animations
- **TypeScript** throughout
- Deployable to **Vercel** with zero config

## API Integration

The site is designed to connect to a POS REST API. When the real API is not available, it falls back to built-in mock data that matches the expected schema.

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | POS API base URL | `https://api.brewandboard.com/v1` |
| `NEXT_PUBLIC_API_KEY` | Bearer token for API auth | (mock mode if empty) |
| `STAFF_PASSWORD` | Password for staff dashboard | `brew-staff-2024` |

### API Endpoints

#### `GET /menu`
Returns the full menu grouped by category.

**Response:**
```json
[
  {
    "category": "Coffee",
    "items": [
      {
        "id": "espresso-01",
        "name": "Classic Espresso",
        "description": "Rich, bold double shot.",
        "price": 3.50,
        "category": "Coffee",
        "tags": ["hot", "classic"],
        "available": true
      }
    ]
  }
]
```

#### `POST /orders`
Submit a new order.

**Request:**
```json
{
  "items": [{ "menuItemId": "latte-01", "quantity": 2 }],
  "customerName": "Alex",
  "customerEmail": "alex@example.com",
  "notes": "Extra hot",
  "promoCode": "GAME10",
  "tableNumber": 3
}
```

**Response:**
```json
{
  "id": "ord-abc123",
  "items": [{ "menuItemId": "latte-01", "name": "Oat Milk Latte", "quantity": 2, "price": 5.50 }],
  "status": "pending",
  "customerName": "Alex",
  "total": 11.00,
  "createdAt": "2026-03-06T12:00:00Z",
  "tableNumber": 3
}
```

#### `GET /availability?date=2026-03-15&partySize=4`
Check table availability for a given date and party size.

**Response:**
```json
{
  "date": "2026-03-15",
  "partySize": 4,
  "slots": [
    { "time": "09:00", "available": true },
    { "time": "09:30", "available": false },
    { "time": "10:00", "available": true }
  ]
}
```

#### `GET /orders` (staff)
List all orders (used by staff dashboard).

#### `PATCH /orders/:id` (staff)
Update order status. Body: `{ "status": "preparing" | "ready" | "completed" | "cancelled" }`

### Mock API Routes

The app also exposes local API routes that serve mock data, useful for testing:

- `GET /api/menu`
- `GET /api/orders` / `POST /api/orders`
- `GET /api/availability?date=...&partySize=...`

## Getting Started

```bash
# Install dependencies
npm install

# Copy env file and configure
cp .env.example .env.local

# Run development server
npm run dev

# Build for production
npm run build
```

## Staff Dashboard

Navigate to `/staff` and enter the staff password (default: `brew-staff-2024`). The dashboard shows:

- **Orders Queue**: Real-time list of orders with status progression (pending → preparing → ready → completed)
- **Table Map**: Visual grid of all tables with status indicators (available/occupied/reserved). Click to cycle status.

## Deployment

This project is configured for Vercel deployment:

```bash
# Deploy via Vercel CLI
npx vercel
```

Set environment variables in your Vercel project settings for production API connectivity.
