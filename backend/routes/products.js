const express = require('express');
const axios = require('axios');
const router = express.Router();

// GET /api/products - Fetch products from Fake Store API
router.get('/', async (req, res) => {
  try {
    const response = await axios.get('https://fakestoreapi.com/products');
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching products:', error.message);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

module.exports = router;
