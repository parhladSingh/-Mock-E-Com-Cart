const mongoose = require('mongoose');

const receiptItemSchema = new mongoose.Schema({
  productId: Number,
  name: String,
  price: Number,
  quantity: Number,
  lineTotal: Number
});

const receiptSchema = new mongoose.Schema({
  receiptId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: String,
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  customerEmail: {
    type: String,
    required: true
  },
  items: [receiptItemSchema],
  total: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Receipt', receiptSchema);
