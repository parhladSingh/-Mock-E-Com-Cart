const express = require('express');
const Cart = require('../models/Cart');
const router = express.Router();

// GET /api/cart/:userId - Get user's cart
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      cart = await Cart.create({ userId, items: [] });
    }
    
    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    res.json({
      items: cart.items,
      total: parseFloat(total.toFixed(2))
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// POST /api/cart - Add or update item in cart
router.post('/', async (req, res) => {
  try {
    const { userId, productId, name, price, quantity, image } = req.body;
    
    if (!userId || !productId || !name || !price || !quantity) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      cart = await Cart.create({ userId, items: [] });
    }
    
    const existingItemIndex = cart.items.findIndex(item => item.productId === productId);
    
    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, name, price, quantity, image });
    }
    
    cart.updatedAt = Date.now();
    await cart.save();
    
    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    res.json({
      message: 'Item added to cart',
      items: cart.items,
      total: parseFloat(total.toFixed(2))
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// PUT /api/cart/:userId/:productId - Update item quantity
router.put('/:userId/:productId', async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const { quantity } = req.body;
    
    if (!quantity || quantity < 1) {
      return res.status(400).json({ error: 'Invalid quantity' });
    }
    
    const cart = await Cart.findOne({ userId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    const itemIndex = cart.items.findIndex(item => item.productId === parseInt(productId));
    
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    
    cart.items[itemIndex].quantity = quantity;
    cart.updatedAt = Date.now();
    await cart.save();
    
    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    res.json({
      message: 'Cart updated',
      items: cart.items,
      total: parseFloat(total.toFixed(2))
    });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

// DELETE /api/cart/:userId/:productId - Remove item from cart
router.delete('/:userId/:productId', async (req, res) => {
  try {
    const { userId, productId } = req.params;
    
    console.log('Removing item - userId:', userId, 'productId:', productId, 'type:', typeof productId);
    
    const cart = await Cart.findOne({ userId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    console.log('Cart items before removal:', cart.items.map(i => ({ id: i.productId, type: typeof i.productId })));
    
    const productIdNum = parseInt(productId, 10);
    const initialLength = cart.items.length;
    cart.items = cart.items.filter(item => item.productId !== productIdNum);
    
    console.log('Items removed:', initialLength - cart.items.length);
    
    cart.updatedAt = Date.now();
    await cart.save();
    
    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    res.json({
      message: 'Item removed from cart',
      items: cart.items,
      total: parseFloat(total.toFixed(2))
    });
  } catch (error) {
    console.error('Error removing from cart:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

// DELETE /api/cart/clear/:userId - Clear entire cart (changed route to avoid conflict)
router.delete('/clear/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const cart = await Cart.findOne({ userId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    cart.items = [];
    cart.updatedAt = Date.now();
    await cart.save();
    
    res.json({
      message: 'Cart cleared',
      items: [],
      total: 0
    });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

module.exports = router;
