# Frontend Documentation

## Overview

React-based e-commerce frontend with responsive design and real-time cart management.

## Tech Stack

- **React 18** - UI library
- **Axios** - HTTP client
- **React Toastify** - Toast notifications
- **CSS3** - Styling with Flexbox and Grid

## Project Structure

```
frontend/
├── public/
│   └── index.html           # HTML template
├── src/
│   ├── components/
│   │   ├── Header.js        # Navigation header
│   │   ├── Header.css
│   │   ├── ProductGrid.js   # Product listing
│   │   ├── ProductGrid.css
│   │   ├── ProductCard.js   # Individual product
│   │   ├── ProductCard.css
│   │   ├── Cart.js          # Cart sidebar
│   │   ├── Cart.css
│   │   ├── ReceiptModal.js  # Order confirmation
│   │   └── ReceiptModal.css
│   ├── services/
│   │   └── api.js           # API service layer
│   ├── App.js               # Main component
│   ├── App.css
│   ├── index.js             # Entry point
│   └── index.css
└── package.json
```

## Features

### Product Grid
- Responsive grid layout (auto-adjusts columns)
- Product cards with image, title, category, price
- Add to cart functionality
- Loading states
- Error handling

### Cart Management
- Slide-in sidebar
- Real-time quantity updates
- Remove items
- Line totals and grand total
- Empty cart state

### Checkout Flow
1. Click "Proceed to Checkout"
2. Fill in customer details (name, email)
3. Submit order
4. View receipt modal
5. Cart automatically clears

### Receipt Modal
- Order confirmation
- Receipt ID and timestamp
- Customer information
- Itemized list with totals
- Professional design

## Responsive Design

### Breakpoints

- **Desktop**: > 768px
  - Multi-column product grid
  - 450px cart sidebar

- **Tablet**: 481px - 768px
  - Adjusted grid columns
  - Full-width cart

- **Mobile**: ≤ 480px
  - Single column layout
  - Stacked elements
  - Touch-friendly buttons

## State Management

### App State

```javascript
{
  products: [],              // Product list from API
  cart: {
    items: [],              // Cart items
    total: 0                // Cart total
  },
  loading: false,           // Loading state
  showCart: false,          // Cart visibility
  receipt: null             // Receipt data
}
```

### User ID Management

- Generated on first visit
- Stored in localStorage
- Used for cart persistence
- Format: `user-{timestamp}-{random}`

## API Integration

All API calls are centralized in `services/api.js`:

```javascript
api.getProducts()
api.getCart()
api.addToCart(product, quantity)
api.updateCartItem(productId, quantity)
api.removeFromCart(productId)
api.checkout(name, email)
```

## Styling Approach

- **No CSS frameworks** - Pure CSS
- **CSS Grid** - Product layout
- **Flexbox** - Component alignment
- **CSS Variables** - Could be added for theming
- **Animations** - Smooth transitions and slides

## Toast Notifications

Types of notifications:
- **Success** (green) - Item added, order placed
- **Info** (blue) - Cart updated, item removed
- **Error** (red) - API failures, validation errors

## Error Handling

### Network Errors
- Toast notification with user-friendly message
- Console logging for debugging
- Graceful degradation

### Validation
- Required fields in checkout form
- Email format validation
- Quantity constraints (min: 1)

## Performance Optimizations

- Lazy loading could be added for images
- Debouncing for quantity updates
- Memoization opportunities with React.memo
- Code splitting with React.lazy

## Accessibility

- Semantic HTML elements
- Button states (disabled, hover)
- Keyboard navigation support
- ARIA labels could be added

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

```bash
npm start          # Start dev server
npm run build      # Production build
npm test           # Run tests
```

## Environment

The app expects backend API at `http://localhost:5000`

This is configured via proxy in `package.json`:
```json
"proxy": "http://localhost:5000"
```

## Future Enhancements

- Product search and filtering
- Category navigation
- Product detail pages
- Wishlist functionality
- Order history
- User authentication
- Dark mode
- Internationalization
