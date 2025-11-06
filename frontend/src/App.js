import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import ReceiptModal from './components/ReceiptModal';
import { api } from './services/api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      toast.error('Failed to load products. Please try again.');
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const data = await api.getCart();
      setCart(data);
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      const data = await api.addToCart(product);
      setCart(data);
      toast.success(`${product.title} added to cart!`);
    } catch (error) {
      toast.error('Failed to add item to cart. Please try again.');
      console.error('Error adding to cart:', error);
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      const data = await api.updateCartItem(productId, newQuantity);
      setCart(data);
      toast.info('Cart updated');
    } catch (error) {
      toast.error('Failed to update cart. Please try again.');
      console.error('Error updating cart:', error);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      const data = await api.removeFromCart(productId);
      setCart(data);
      toast.info('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item. Please try again.');
      console.error('Error removing item:', error);
    }
  };

  const handleCheckout = async (customerName, customerEmail) => {
    try {
      const response = await api.checkout(customerName, customerEmail);
      setReceipt(response.receipt);
      setCart({ items: [], total: 0 });
      setShowCart(false);
      toast.success('Order placed successfully!');
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to process checkout. Please try again.';
      toast.error(errorMessage);
      console.error('Error during checkout:', error);
    }
  };

  const cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <Header 
        cartItemCount={cartItemCount}
        onCartClick={() => setShowCart(true)}
      />
      
      <main>
        <ProductGrid 
          products={products}
          onAddToCart={handleAddToCart}
          loading={loading}
        />
      </main>

      {showCart && (
        <Cart
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClose={() => setShowCart(false)}
          onCheckout={handleCheckout}
        />
      )}

      {receipt && (
        <ReceiptModal
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;
