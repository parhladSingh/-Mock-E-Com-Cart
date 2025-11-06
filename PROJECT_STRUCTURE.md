# Project Structure

Complete overview of the project organization.

## Directory Tree

```
ecommerce-cart-app/
├── backend/                      # Backend API server
│   ├── models/                   # MongoDB schemas
│   │   ├── Cart.js              # Cart model
│   │   └── Receipt.js           # Receipt model
│   ├── routes/                   # API route handlers
│   │   ├── products.js          # Product endpoints
│   │   ├── cart.js              # Cart endpoints
│   │   └── checkout.js          # Checkout endpoints
│   ├── .env                      # Environment variables
│   ├── server.js                 # Express server setup
│   ├── package.json              # Backend dependencies
│   └── README.md                 # Backend documentation
│
├── frontend/                     # React frontend
│   ├── public/                   # Static files
│   │   └── index.html           # HTML template
│   ├── src/                      # Source code
│   │   ├── components/          # React components
│   │   │   ├── Header.js        # Navigation header
│   │   │   ├── Header.css
│   │   │   ├── ProductGrid.js   # Product listing
│   │   │   ├── ProductGrid.css
│   │   │   ├── ProductCard.js   # Individual product
│   │   │   ├── ProductCard.css
│   │   │   ├── Cart.js          # Cart sidebar
│   │   │   ├── Cart.css
│   │   │   ├── ReceiptModal.js  # Order confirmation
│   │   │   └── ReceiptModal.css
│   │   ├── services/            # API service layer
│   │   │   └── api.js           # API client
│   │   ├── App.js               # Main app component
│   │   ├── App.css              # App styles
│   │   ├── index.js             # Entry point
│   │   └── index.css            # Global styles
│   ├── package.json              # Frontend dependencies
│   └── README.md                 # Frontend documentation
│
├── screenshots/                  # App screenshots (to be added)
│   ├── product-grid-desktop.png
│   ├── product-grid-mobile.png
│   ├── cart-sidebar.png
│   └── receipt-modal.png
│
├── .gitignore                    # Git ignore rules
├── README.md                     # Main documentation
├── SETUP.md                      # Detailed setup guide
├── QUICK_START.md                # Quick start guide
├── FEATURES.md                   # Feature documentation
├── SCREENSHOTS.md                # Screenshot guide
├── PROJECT_STRUCTURE.md          # This file
├── start.bat                     # Windows quick start
└── start.sh                      # Unix quick start
```

## File Descriptions

### Root Level

| File | Purpose |
|------|---------|
| README.md | Main project documentation with overview and setup |
| SETUP.md | Detailed installation and configuration guide |
| QUICK_START.md | Fast-track setup for experienced developers |
| FEATURES.md | Complete feature list and implementation details |
| SCREENSHOTS.md | Guide for capturing app screenshots |
| PROJECT_STRUCTURE.md | This file - project organization reference |
| .gitignore | Files and folders to exclude from Git |
| start.bat | Windows batch script to start all services |
| start.sh | Unix shell script to start all services |

### Backend Files

#### Core Files

| File | Purpose | Lines |
|------|---------|-------|
| server.js | Express server, middleware, routes | ~50 |
| .env | Environment configuration | ~5 |
| package.json | Dependencies and scripts | ~30 |

#### Models

| File | Purpose | Exports |
|------|---------|---------|
| Cart.js | Cart schema with items array | Cart model |
| Receipt.js | Receipt schema for orders | Receipt model |

#### Routes

| File | Purpose | Endpoints |
|------|---------|-----------|
| products.js | Product operations | GET /api/products |
| cart.js | Cart CRUD operations | GET, POST, PUT, DELETE /api/cart/* |
| checkout.js | Checkout processing | POST /api/checkout |

### Frontend Files

#### Core Files

| File | Purpose | Lines |
|------|---------|-------|
| index.js | React app entry point | ~15 |
| App.js | Main component with state | ~120 |
| index.html | HTML template | ~20 |
| package.json | Dependencies and scripts | ~40 |

#### Components

| Component | Purpose | Props | State |
|-----------|---------|-------|-------|
| Header | Navigation bar | cartItemCount, onCartClick | None |
| ProductGrid | Product listing | products, onAddToCart, loading | None |
| ProductCard | Single product | product, onAddToCart | isAdding |
| Cart | Cart sidebar | cart, onUpdateQuantity, onRemoveItem, onClose, onCheckout | showCheckout, customerName, customerEmail, isProcessing |
| ReceiptModal | Order confirmation | receipt, onClose | None |

#### Services

| File | Purpose | Functions |
|------|---------|-----------|
| api.js | API client | getProducts, getCart, addToCart, updateCartItem, removeFromCart, clearCart, checkout |

## Component Hierarchy

```
App (State Container)
│
├── Header
│   └── Cart Button (with badge)
│
├── ProductGrid
│   └── ProductCard (×20)
│       └── Add to Cart Button
│
├── Cart (Conditional)
│   ├── Cart Items List
│   │   └── Cart Item (×N)
│   │       ├── Quantity Controls
│   │       └── Remove Button
│   └── Checkout Form (Conditional)
│       ├── Name Input
│       ├── Email Input
│       └── Confirm Button
│
├── ReceiptModal (Conditional)
│   ├── Receipt Header
│   ├── Customer Info
│   ├── Items List
│   ├── Total
│   └── Continue Button
│
└── ToastContainer
    └── Toast Notifications
```

## Data Flow

### Product Loading
```
App (useEffect)
  → api.getProducts()
    → Backend: GET /api/products
      → Fake Store API
        → Response: Product[]
  → setProducts(data)
    → ProductGrid renders
      → ProductCard (×20) renders
```

### Add to Cart
```
ProductCard (onClick)
  → App.handleAddToCart(product)
    → api.addToCart(product)
      → Backend: POST /api/cart
        → MongoDB: Update cart
          → Response: Updated cart
  → setCart(data)
  → toast.success()
    → Cart badge updates
```

### Checkout Flow
```
Cart (onSubmit)
  → App.handleCheckout(name, email)
    → api.checkout(name, email)
      → Backend: POST /api/checkout
        → MongoDB: Create receipt
        → MongoDB: Clear cart
          → Response: Receipt data
  → setReceipt(data)
  → setCart(empty)
  → setShowCart(false)
    → ReceiptModal renders
```

## State Management

### App State

```javascript
{
  // Product state
  products: Product[],
  loading: boolean,
  
  // Cart state
  cart: {
    items: CartItem[],
    total: number
  },
  showCart: boolean,
  
  // Receipt state
  receipt: Receipt | null
}
```

### Local Storage

```javascript
{
  userId: string  // Format: "user-{timestamp}-{random}"
}
```

### MongoDB Collections

```javascript
// carts collection
{
  _id: ObjectId,
  userId: string,
  items: [{
    productId: number,
    name: string,
    price: number,
    quantity: number,
    image: string
  }],
  updatedAt: Date
}

// receipts collection
{
  _id: ObjectId,
  receiptId: string,
  userId: string,
  customerName: string,
  customerEmail: string,
  items: [{
    productId: number,
    name: string,
    price: number,
    quantity: number,
    lineTotal: number
  }],
  total: number,
  createdAt: Date
}
```

## API Routes

### Products
- `GET /api/products` → Fetch all products

### Cart
- `GET /api/cart/:userId` → Get user's cart
- `POST /api/cart` → Add/update item
- `PUT /api/cart/:userId/:productId` → Update quantity
- `DELETE /api/cart/:userId/:productId` → Remove item
- `DELETE /api/cart/:userId` → Clear cart

### Checkout
- `POST /api/checkout` → Process order

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **HTTP Client**: Axios
- **Middleware**: CORS, express.json

### Frontend
- **Library**: React 18
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Styling**: Pure CSS (Grid, Flexbox)
- **Build Tool**: Create React App

### Development
- **Package Manager**: npm
- **Version Control**: Git
- **Code Editor**: Any (VS Code recommended)

## Code Statistics

### Backend
- **Total Files**: 8
- **Total Lines**: ~500
- **Models**: 2
- **Routes**: 3
- **Endpoints**: 8

### Frontend
- **Total Files**: 15
- **Total Lines**: ~1200
- **Components**: 5
- **Services**: 1
- **CSS Files**: 6

## Dependencies

### Backend (package.json)
```json
{
  "express": "^4.18.2",
  "mongoose": "^7.5.0",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "axios": "^1.5.0"
}
```

### Frontend (package.json)
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.5.0",
  "react-toastify": "^9.1.3"
}
```

## Build Output

### Development
- Backend: Runs on port 5000
- Frontend: Runs on port 3000
- Hot reload enabled

### Production
- Backend: Node.js process
- Frontend: Static files in `build/` folder
- Can be deployed separately

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-cart
```

### Frontend
No environment variables needed (uses proxy in package.json)

## Git Workflow

### Ignored Files
- node_modules/
- .env files
- build/ directories
- Log files
- OS files (.DS_Store, Thumbs.db)
- IDE files (.vscode/, .idea/)

### Recommended Branches
- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches

## Deployment Considerations

### Backend
- Use environment variables for configuration
- Set up MongoDB Atlas for cloud database
- Use PM2 or similar for process management
- Enable HTTPS in production
- Add rate limiting
- Implement proper logging

### Frontend
- Build with `npm run build`
- Serve static files with nginx or similar
- Update API base URL for production
- Enable HTTPS
- Add CDN for assets
- Implement caching strategies

### Full Stack
- Deploy backend and frontend separately
- Use environment-specific configs
- Set up CI/CD pipeline
- Monitor with logging service
- Implement backup strategy
