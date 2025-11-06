import React from 'react';
import './Header.css';

const Header = ({ cartItemCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">🛍️ E-Shop</h1>
        <button className="cart-button" onClick={onCartClick}>
          🛒 Cart
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
