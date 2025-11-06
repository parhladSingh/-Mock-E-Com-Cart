import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Generate or retrieve userId from localStorage
const getUserId = () => {
  let userId = localStorage.getItem('userId');
  if (!userId) {
    userId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('userId', userId);
  }
  return userId;
};

export const api = {
  // Products
  getProducts: async () => {
    const response = await axios.get(`${API_BASE_URL}/products`);
    return response.data;
  },

  // Cart
  getCart: async () => {
    const userId = getUserId();
    const response = await axios.get(`${API_BASE_URL}/cart/${userId}`);
    return response.data;
  },

  addToCart: async (product, quantity = 1) => {
    const userId = getUserId();
    const response = await axios.post(`${API_BASE_URL}/cart`, {
      userId,
      productId: product.id,
      name: product.title,
      price: product.price,
      quantity,
      image: product.image
    });
    return response.data;
  },

  updateCartItem: async (productId, quantity) => {
    const userId = getUserId();
    const response = await axios.put(`${API_BASE_URL}/cart/${userId}/${productId}`, {
      quantity
    });
    return response.data;
  },

  removeFromCart: async (productId) => {
    const userId = getUserId();
    const response = await axios.delete(`${API_BASE_URL}/cart/${userId}/${productId}`);
    return response.data;
  },

  clearCart: async () => {
    const userId = getUserId();
    const response = await axios.delete(`${API_BASE_URL}/cart/clear/${userId}`);
    return response.data;
  },

  // Checkout
  checkout: async (customerName, customerEmail) => {
    const userId = getUserId();
    const response = await axios.post(`${API_BASE_URL}/checkout`, {
      userId,
      customerName,
      customerEmail
    });
    return response.data;
  }
};
