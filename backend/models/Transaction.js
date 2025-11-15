// backend/models/Transaction.js

const mongoose = require('mongoose');

// Schema define karo - yeh batata hai data kaisa hoga
const transactionSchema = new mongoose.Schema(
  {
    // Title field
    title: {
      type: String,         // Data type
      required: true,       // Zaroori hai
      trim: true            // Extra spaces remove karta hai
    },
    
    // Amount field
    amount: {
      type: Number,
      required: true,
      min: 0               // Negative nahi ho sakta
    },
    
    // Category field
    category: {
      type: String,
      required: true,
      enum: ['Food', 'Rent', 'Shopping', 'Transport', 'Salary', 'Other']
      // Sirf yeh categories allowed hain
    },
    
    // Type field
    type: {
      type: String,
      required: true,
      enum: ['income', 'expense']  // Sirf yeh do types
    }
  },
  {
    timestamps: true  // Automatically createdAt aur updatedAt add karega
  }
);

// Model banao - yeh database table jaise hai
const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;