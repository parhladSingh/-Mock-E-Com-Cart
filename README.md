# E-Commerce Cart App

A full-stack e-commerce cart application with product listing, cart management, and mock checkout functionality.

## Features

- Product grid with items from Fake Store API
- Add to cart with real-time feedback
- Cart management (update quantity, remove items)
- Responsive design (mobile & desktop)
- Mock checkout with receipt generation
- MongoDB persistence with user sessions
- Error handling and loading states

## Tech Stack

**Frontend:**
- React 18
- Axios for API calls
- React Toastify for notifications
- CSS3 for responsive design

**Backend:**
- Node.js + Express
- MongoDB with Mongoose
- CORS enabled
- RESTful API architecture

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd ecommerce-cart-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-cart
```

Start the backend server:

```bash
npm start
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Fetch all products

### Cart
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart` - Add/update item in cart
- `DELETE /api/cart/:userId/:productId` - Remove item from cart
- `DELETE /api/cart/:userId` - Clear entire cart

### Checkout
- `POST /api/checkout` - Process checkout and generate receipt

## Usage

1. Browse products on the home page
2. Click "Add to Cart" to add items
3. View cart by clicking the cart icon in the header
4. Adjust quantities or remove items as needed
5. Click "Checkout" and fill in your details
6. View your receipt after successful checkout

## Features Checklist

### Frontend Features ✅

- ✅ **Product Grid**
  - Responsive grid layout (desktop, tablet, mobile)
  - Products from Fake Store API
  - Product cards with image, name, price, category
  - Add to Cart button with loading state
  - Toast notification on add

- ✅ **Cart Management**
  - Slide-in sidebar accessible from header
  - Cart icon with item count badge
  - List of cart items with images
  - Editable quantity (+ / - buttons)
  - Remove item button
  - Line totals and grand total
  - Empty cart state
  - Real-time updates

- ✅ **Checkout Flow**
  - Checkout form (name, email)
  - Email validation
  - Disabled checkout when cart is empty
  - Loading state during processing
  - Mock checkout (no real payment)

- ✅ **Receipt Modal**
  - Order confirmation with receipt ID
  - Timestamp
  - Customer information
  - Itemized list with quantities and totals
  - Professional design
  - Auto-clear cart after checkout

- ✅ **Responsive Design**
  - Mobile-first approach
  - Breakpoints for mobile, tablet, desktop
  - Touch-friendly buttons
  - Stacking layouts on small screens

- ✅ **Error Handling**
  - User-friendly error messages
  - Toast notifications for all states
  - Network error handling
  - Validation feedback

- ✅ **Loading States**
  - Product loading spinner
  - Button loading states
  - Smooth transitions

### Backend Features ✅

- ✅ **REST API**
  - GET /api/products - Fetch products
  - GET /api/cart/:userId - Get cart
  - POST /api/cart - Add/update cart item
  - PUT /api/cart/:userId/:productId - Update quantity
  - DELETE /api/cart/:userId/:productId - Remove item
  - DELETE /api/cart/:userId - Clear cart
  - POST /api/checkout - Process checkout

- ✅ **Database Persistence**
  - MongoDB with Mongoose
  - Cart model with user association
  - Receipt model for order history
  - Automatic timestamps

- ✅ **Integration**
  - Fake Store API integration
  - CORS enabled
  - Error handling middleware
  - Input validation

- ✅ **User Management**
  - Mock user system (localStorage-based)
  - Cart persistence per user
  - Receipt generation with unique IDs

## Screenshots

See [SCREENSHOTS.md](SCREENSHOTS.md) for screenshot capture guide.

<!-- Add your screenshots here after running the app -->

### Product Grid
![Product Grid - Desktop View]

### Cart Sidebar
![Cart Management]

### Checkout & Receipt
![Checkout Process]

### Mobile Responsive
![Mobile Views]

## Project Structure

```
/backend
  /models       - MongoDB schemas
  /routes       - API route handlers
  server.js     - Express server setup

/frontend
  /src
    /components - React components
    /services   - API service layer
    App.js      - Main app component
    App.css     - Styles
```

## Additional Documentation

- **[SETUP.md](SETUP.md)** - Detailed installation and troubleshooting guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment guide
- **[SCREENSHOTS.md](SCREENSHOTS.md)** - Screenshot capture guide

## Notes

- This is a demo app with mock checkout (no real payments)
- Cart data persists in MongoDB
- Uses a simple userId system (can be extended with authentication)
- Products are fetched from Fake Store API (requires internet connection)
