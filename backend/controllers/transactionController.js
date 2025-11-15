

const Transaction = require('../models/Transaction');

// ✅ CONTROLLER 1: Sare transactions get karo
const getAllTransactions = async (req, res) => {
  try {
    // Database se sare transactions fetch karo
    // .sort({ createdAt: -1 }) = Latest first
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ 
      message: 'Transactions nat fetched ', 
      error: error.message 
    });
  }
};

// ✅ CONTROLLER 2: Naya transaction add karo
const createTransaction = async (req, res) => {
  try {
    const { title, amount, category, type } = req.body;

    // Validation - check karo sab fields aayi hain ya nahi
    if (!title || !amount || !category || !type) {
      return res.status(400).json({ 
        message: 'Sari fields zaroori hain!' 
      });
    }

    // Amount positive honi chahiye
    if (amount <= 0) {
      return res.status(400).json({ 
        message: 'Amount positive hona chahiye!' 
      });
    }

    // Type sirf income ya expense ho sakti hai
    if (type !== 'income' && type !== 'expense') {
      return res.status(400).json({ 
        message: 'Type sirf income ya expense ho sakta hai!' 
      });
    }

    // Naya transaction create karo database mein
    const newTransaction = await Transaction.create({
      title,
      amount,
      category,
      type
    });

    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(500).json({ 
      message: 'Transaction not added', 
      error: error.message 
    });
  }
};

// ✅ CONTROLLER 3: Transaction delete karo
const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    // ID se transaction dhundo aur delete karo
    const transaction = await Transaction.findByIdAndDelete(id);

    // Agar transaction nahi mila
    if (!transaction) {
      return res.status(404).json({ 
        message: 'Transaction nahi mila!' 
      });
    }

    res.status(200).json({ 
      message: 'Transaction delete ho gaya!',
      deletedTransaction: transaction
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Transaction delete nahi hua', 
      error: error.message 
    });
  }
};
module.exports = {
  getAllTransactions,
  createTransaction,
  deleteTransaction
};
