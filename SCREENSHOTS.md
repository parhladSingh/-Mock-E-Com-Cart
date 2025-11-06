# Screenshots Guide

This document describes what screenshots to capture for the README.

## Required Screenshots

### 1. Product Grid (Desktop)
**Filename:** `screenshots/product-grid-desktop.png`

**What to capture:**
- Full page view showing the product grid
- Multiple products visible (at least 6-8)
- Header with cart icon
- Responsive grid layout

**How to capture:**
1. Open app at `http://localhost:3000`
2. Wait for products to load
3. Take full-page screenshot
4. Recommended resolution: 1920x1080

---

### 2. Product Grid (Mobile)
**Filename:** `screenshots/product-grid-mobile.png`

**What to capture:**
- Mobile view of product grid
- Single column layout
- Touch-friendly buttons

**How to capture:**
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select iPhone or Android device
4. Take screenshot
5. Recommended resolution: 375x667

---

### 3. Add to Cart Toast
**Filename:** `screenshots/add-to-cart-toast.png`

**What to capture:**
- Product grid with toast notification visible
- "Added to cart" success message
- Cart badge showing item count

**How to capture:**
1. Click "Add to Cart" on a product
2. Quickly capture screenshot while toast is visible
3. Toast appears in bottom-right corner

---

### 4. Cart Sidebar (With Items)
**Filename:** `screenshots/cart-sidebar.png`

**What to capture:**
- Cart sidebar open
- Multiple items in cart
- Quantity controls visible
- Total amount displayed
- "Proceed to Checkout" button

**How to capture:**
1. Add 2-3 items to cart
2. Click cart icon in header
3. Capture full sidebar

---

### 5. Empty Cart
**Filename:** `screenshots/empty-cart.png`

**What to capture:**
- Cart sidebar with no items
- "Your cart is empty" message
- "Continue Shopping" button

**How to capture:**
1. Clear all items from cart
2. Open cart sidebar
3. Take screenshot

---

### 6. Checkout Form
**Filename:** `screenshots/checkout-form.png`

**What to capture:**
- Cart sidebar with checkout form visible
- Name and email input fields
- "Confirm Purchase" button
- Cart items still visible above

**How to capture:**
1. Add items to cart
2. Click "Proceed to Checkout"
3. Capture the form

---

### 7. Receipt Modal
**Filename:** `screenshots/receipt-modal.png`

**What to capture:**
- Receipt modal overlay
- Receipt ID and timestamp
- Customer information
- Itemized list of products
- Total amount
- Success message

**How to capture:**
1. Complete checkout process
2. Fill in name and email
3. Click "Confirm Purchase"
4. Capture receipt modal immediately

---

### 8. Mobile Cart View
**Filename:** `screenshots/cart-mobile.png`

**What to capture:**
- Full-width cart on mobile
- Touch-friendly controls
- Responsive layout

**How to capture:**
1. Switch to mobile view in DevTools
2. Open cart with items
3. Take screenshot

---

### 9. Error State
**Filename:** `screenshots/error-toast.png`

**What to capture:**
- Error toast notification
- Red error styling

**How to capture:**
1. Stop backend server
2. Try to add item to cart
3. Capture error toast

---

### 10. Loading State
**Filename:** `screenshots/loading-state.png`

**What to capture:**
- Loading spinner
- "Loading products..." message

**How to capture:**
1. Refresh page
2. Quickly capture before products load
3. Or throttle network in DevTools

---

## Screenshot Organization

Create a `screenshots` folder in the project root:

```
ecommerce-cart-app/
├── screenshots/
│   ├── product-grid-desktop.png
│   ├── product-grid-mobile.png
│   ├── add-to-cart-toast.png
│   ├── cart-sidebar.png
│   ├── empty-cart.png
│   ├── checkout-form.png
│   ├── receipt-modal.png
│   ├── cart-mobile.png
│   ├── error-toast.png
│   └── loading-state.png
└── ...
```

## Adding Screenshots to README

Update the README.md with:

```markdown
## Screenshots

### Product Grid
![Product Grid](screenshots/product-grid-desktop.png)

### Cart Management
![Cart Sidebar](screenshots/cart-sidebar.png)

### Checkout Process
![Checkout Form](screenshots/checkout-form.png)

### Order Confirmation
![Receipt Modal](screenshots/receipt-modal.png)

### Mobile Responsive
<div style="display: flex; gap: 10px;">
  <img src="screenshots/product-grid-mobile.png" width="300" alt="Mobile Product Grid">
  <img src="screenshots/cart-mobile.png" width="300" alt="Mobile Cart">
</div>
```

## Tips for Great Screenshots

1. **Clean Browser**: Use incognito mode or hide bookmarks bar
2. **Consistent Data**: Use the same products in multiple screenshots
3. **Good Lighting**: Ensure UI is clearly visible
4. **Annotations**: Consider adding arrows or highlights for key features
5. **File Size**: Optimize images (use PNG for UI, compress if needed)
6. **Naming**: Use descriptive, consistent filenames
7. **Resolution**: Capture at actual size, don't scale up

## Tools for Screenshots

- **Windows**: Snipping Tool, Win+Shift+S
- **macOS**: Cmd+Shift+4
- **Browser**: DevTools screenshot feature (Ctrl+Shift+P > "Capture screenshot")
- **Extensions**: Awesome Screenshot, Nimbus Screenshot
