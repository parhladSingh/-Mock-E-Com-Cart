import React from 'react';
import './ReceiptModal.css';

const ReceiptModal = ({ receipt, onClose }) => {
  if (!receipt) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="receipt-header">
          <h2>✅ Order Confirmed!</h2>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="receipt-body">
          <div className="receipt-info">
            <p><strong>Receipt ID:</strong> {receipt.receiptId}</p>
            <p><strong>Date:</strong> {formatDate(receipt.timestamp)}</p>
            <p><strong>Customer:</strong> {receipt.customerName}</p>
            <p><strong>Email:</strong> {receipt.customerEmail}</p>
          </div>

          <div className="receipt-items">
            <h3>Order Items</h3>
            {receipt.items.map((item, index) => (
              <div key={index} className="receipt-item">
                <div className="receipt-item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-qty">x{item.quantity}</span>
                </div>
                <span className="item-total">${item.lineTotal.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="receipt-total">
            <span>Total Amount:</span>
            <span className="total-value">${receipt.total.toFixed(2)}</span>
          </div>

          <div className="receipt-message">
            <p>Thank you for your purchase! 🎉</p>
            <p>A confirmation email has been sent to {receipt.customerEmail}</p>
          </div>
        </div>

        <button className="continue-btn" onClick={onClose}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default ReceiptModal;
