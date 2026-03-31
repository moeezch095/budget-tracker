

const mongoose = require('mongoose');

// Schema 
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
    timestamps: true  // A
  }
);


const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;