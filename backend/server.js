// backend/server.js

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const app = express();
const PORT = 5000;

// Database connect
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const transactionRoutes = require('./routes/transactionRoutes');
app.use('/api/transactions', transactionRoutes);

// Default Route
app.get('/', (req, res) => {
  res.json({
    message: 'Budget Tracker API is running'
  });
});

// 404 Route
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
