const express = require('express');
const Cart = require('../models/Cart');
const Receipt = require('../models/Receipt');
const router = express.Router();

// POST /api/checkout - Process checkout
router.post('/', async (req, res) => {
  try {
    const { userId, customerName, customerEmail } = req.body;
    
    if (!userId || !customerName || !customerEmail) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    
    const cart = await Cart.findOne({ userId });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }
    
    // Calculate totals
    const items = cart.items.map(item => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      lineTotal: parseFloat((item.price * item.quantity).toFixed(2))
    }));
    
    const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
    
    // Generate receipt ID
    const receiptId = `RCP-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    // Create receipt
    const receipt = await Receipt.create({
      receiptId,
      userId,
      customerName,
      customerEmail,
      items,
      total: parseFloat(total.toFixed(2))
    });
    
    // Clear cart
    cart.items = [];
    await cart.save();
    
    res.json({
      message: 'Checkout successful',
      receipt: {
        receiptId: receipt.receiptId,
        customerName: receipt.customerName,
        customerEmail: receipt.customerEmail,
        items: receipt.items,
        total: receipt.total,
        timestamp: receipt.createdAt
      }
    });
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({ error: 'Failed to process checkout' });
  }
});

module.exports = router;
