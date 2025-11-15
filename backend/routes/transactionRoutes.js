// backend/routes/transactionRoutes.js

const express = require('express');
const router = express.Router();

// Controllers import karo
const {
  getAllTransactions,
  createTransaction,
  deleteTransaction
} = require('../controllers/transactionController');

// 🔗 ROUTE 1: GET /api/transactions
// Purpose: Sare transactions fetch karne ke liye
router.get('/', getAllTransactions);

// 🔗 ROUTE 2: POST /api/transactions
// Purpose: Naya transaction add karne ke liye
router.post('/', createTransaction);

// 🔗 ROUTE 3: DELETE /api/transactions/:id
// Purpose: Transaction delete karne ke liye
router.delete('/:id', deleteTransaction);

module.exports = router;
