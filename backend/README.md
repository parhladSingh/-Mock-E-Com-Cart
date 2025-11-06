# Backend API Documentation

## Overview

RESTful API built with Node.js, Express, and MongoDB for e-commerce cart functionality.

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Axios** - HTTP client for external API calls
- **CORS** - Cross-origin resource sharing

## Project Structure

```
backend/
├── models/
│   ├── Cart.js          # Cart schema
│   └── Receipt.js       # Receipt schema
├── routes/
│   ├── products.js      # Product endpoints
│   ├── cart.js          # Cart endpoints
│   └── checkout.js      # Checkout endpoints
├── server.js            # Express server setup
├── .env                 # Environment variables
└── package.json         # Dependencies
```

## API Endpoints

### Products

#### GET /api/products
Fetch all products from Fake Store API

**Response:**
```json
[
  {
    "id": 1,
    "title": "Product Name",
    "price": 29.99,
    "description": "Product description",
    "category": "electronics",
    "image": "https://..."
  }
]
```

### Cart

#### GET /api/cart/:userId
Get user's cart

**Parameters:**
- `userId` (path) - User identifier

**Response:**
```json
{
  "items": [
    {
      "productId": 1,
      "name": "Product Name",
      "price": 29.99,
      "quantity": 2,
      "image": "https://..."
    }
  ],
  "total": 59.98
}
```

#### POST /api/cart
Add or update item in cart

**Request Body:**
```json
{
  "userId": "user-123",
  "productId": 1,
  "name": "Product Name",
  "price": 29.99,
  "quantity": 1,
  "image": "https://..."
}
```

**Response:**
```json
{
  "message": "Item added to cart",
  "items": [...],
  "total": 59.98
}
```

#### PUT /api/cart/:userId/:productId
Update item quantity

**Parameters:**
- `userId` (path) - User identifier
- `productId` (path) - Product identifier

**Request Body:**
```json
{
  "quantity": 3
}
```

#### DELETE /api/cart/:userId/:productId
Remove item from cart

**Parameters:**
- `userId` (path) - User identifier
- `productId` (path) - Product identifier

#### DELETE /api/cart/:userId
Clear entire cart

**Parameters:**
- `userId` (path) - User identifier

### Checkout

#### POST /api/checkout
Process checkout and generate receipt

**Request Body:**
```json
{
  "userId": "user-123",
  "customerName": "John Doe",
  "customerEmail": "john@example.com"
}
```

**Response:**
```json
{
  "message": "Checkout successful",
  "receipt": {
    "receiptId": "RCP-1234567890-ABC123",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "items": [...],
    "total": 59.98,
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}
```

## Database Models

### Cart Model

```javascript
{
  userId: String (required, unique),
  items: [{
    productId: Number (required),
    name: String (required),
    price: Number (required),
    quantity: Number (required, min: 1),
    image: String
  }],
  updatedAt: Date (default: Date.now)
}
```

### Receipt Model

```javascript
{
  receiptId: String (required, unique),
  userId: String (required),
  customerName: String (required),
  customerEmail: String (required),
  items: [{
    productId: Number,
    name: String,
    price: Number,
    quantity: Number,
    lineTotal: Number
  }],
  total: Number (required),
  createdAt: Date (default: Date.now)
}
```

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

Error response format:
```json
{
  "error": "Error message description"
}
```

## Running Tests

```bash
npm test
```

## Development

Run with auto-reload:
```bash
npm run dev
```
