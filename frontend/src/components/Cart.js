import React, { useState } from 'react';
import './Cart.css';

const Cart = ({ cart, onUpdateQuantity, onRemoveItem, onClose, onCheckout }) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckoutClick = () => {
    setShowCheckout(true);
  };

  const handleSubmitCheckout = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    await onCheckout(customerName, customerEmail);
    setIsProcessing(false);
    setShowCheckout(false);
    setCustomerName('');
    setCustomerEmail('');
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {cart.items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button className="continue-shopping-btn" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.items.map(item => (
                <div key={item.productId} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    <div className="quantity-controls">
                      <button 
                        onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}>
                        +
                      </button>
                    </div>
                    <p className="line-total">
                      Total: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => onRemoveItem(item.productId)}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <span className="total-amount">${cart.total.toFixed(2)}</span>
              </div>
              
              {!showCheckout ? (
                <button 
                  className="checkout-btn"
                  onClick={handleCheckoutClick}
                >
                  Proceed to Checkout
                </button>
              ) : (
                <form className="checkout-form" onSubmit={handleSubmitCheckout}>
                  <h3>Checkout Details</h3>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    required
                  />
                  <button 
                    type="submit" 
                    className="confirm-btn"
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : 'Confirm Purchase'}
                  </button>
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => setShowCheckout(false)}
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
