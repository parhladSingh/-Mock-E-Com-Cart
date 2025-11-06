# Detailed Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB**
   - Option A: Local installation from https://www.mongodb.com/try/download/community
   - Option B: Use MongoDB Atlas (free cloud database): https://www.mongodb.com/cloud/atlas
   - Verify installation: `mongod --version`

3. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

## Step-by-Step Installation

### 1. Clone and Navigate to Project

```bash
git clone <your-repo-url>
cd ecommerce-cart-app
```

### 2. Backend Setup

#### Install Dependencies

```bash
cd backend
npm install
```

#### Configure Environment Variables

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-cart
```

**For MongoDB Atlas:**
Replace `MONGODB_URI` with your Atlas connection string:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/ecommerce-cart?retryWrites=true&w=majority
```

#### Start MongoDB (if using local installation)

**Windows:**
```bash
mongod
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
```

#### Start Backend Server

```bash
npm start
```

You should see:
```
Server running on port 5000
MongoDB connected successfully
```

### 3. Frontend Setup

Open a **new terminal window** (keep backend running):

```bash
cd frontend
npm install
```

#### Start Frontend Development Server

```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoNetworkError: failed to connect to server"**

- Ensure MongoDB is running
- Check if port 27017 is available
- Verify MONGODB_URI in `.env` file

### Port Already in Use

**Backend (Port 5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

**Frontend (Port 3000):**
- The app will prompt to use a different port
- Or manually change port in `package.json`

### CORS Issues

If you see CORS errors:
- Ensure backend is running on port 5000
- Check that frontend proxy is configured in `frontend/package.json`

### API Connection Failed

- Verify backend is running: visit `http://localhost:5000`
- Check browser console for error messages
- Ensure no firewall is blocking connections

## Testing the Application

1. **View Products**: Products should load from Fake Store API
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click cart icon in header
4. **Update Quantity**: Use +/- buttons in cart
5. **Remove Items**: Click trash icon
6. **Checkout**: Fill in name and email, click "Confirm Purchase"
7. **View Receipt**: Receipt modal should appear with order details

## Building for Production

### Backend

```bash
cd backend
npm start
```

For production deployment, consider using PM2:
```bash
npm install -g pm2
pm2 start server.js
```

### Frontend

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `build` folder.

## Environment Variables Reference

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/ecommerce-cart |

## API Testing with cURL

Test backend endpoints directly:

```bash
# Get products
curl http://localhost:5000/api/products

# Get cart
curl http://localhost:5000/api/cart/test-user

# Add to cart
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"userId":"test-user","productId":1,"name":"Test Product","price":29.99,"quantity":1}'
```

## Next Steps

- Add user authentication
- Implement payment gateway integration
- Add product search and filtering
- Create admin dashboard
- Add order history
- Implement email notifications
