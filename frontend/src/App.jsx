// frontend/src/App.jsx

import { useState, useEffect } from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Summary from './components/Summary';
import CategoryChart from './components/CategoryChart';
import './App.css';

// API functions import karo
import { 
  getAllTransactions, 
  createTransaction, 
  deleteTransaction 
} from './api/transactionAPI';

function App() {
  // State - transactions store karne ke liye
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔥 Component load hone par data fetch karo
  useEffect(() => {
    fetchTransactions();
  }, []);

  // ✅ FUNCTION 1: Sare transactions fetch karo
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const data = await getAllTransactions();
      setTransactions(data);
      setError(null);
    } catch (err) {
      setError('Transactions load nahi ho paye!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FUNCTION 2: Naya transaction add karo
  const handleAddTransaction = async (newTransaction) => {
    try {
      const addedTransaction = await createTransaction(newTransaction);
      // State mein add karo
      setTransactions([addedTransaction, ...transactions]);
      alert('✅ Transaction add ho gaya!');
    } catch (err) {
      alert('❌ Transaction add nahi hua. Try again!');
      console.error(err);
    }
  };

  // ✅ FUNCTION 3: Transaction delete karo
  const handleDeleteTransaction = async (id) => {
    const confirmDelete = window.confirm('Kya aap sure hain?');
    if (!confirmDelete) return;

    try {
      await deleteTransaction(id);
      // State se remove karo
      setTransactions(transactions.filter(t => t._id !== id));
      alert('✅ Transaction delete ho gaya!');
    } catch (err) {
      alert('❌ Transaction delete nahi hua. Try again!');
      console.error(err);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading transactions...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="error-container">
        <h2>❌ Error</h2>
        <p>{error}</p>
        <button onClick={fetchTransactions} className="btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="App">
      <header>
        <h1>💰 Budget Tracker</h1>
        <p>“Track your income and expenses.”</p>
      </header>

      <main className="container">
        {/* Summary Section */}
        <Summary transactions={transactions} />

        {/* Form and Chart */}
        <div className="content-grid">
          <TransactionForm onAddTransaction={handleAddTransaction} />
          <CategoryChart transactions={transactions} />
        </div>

        {/* Transaction List */}
        <TransactionList 
          transactions={transactions} 
          onDelete={handleDeleteTransaction} 
        />
      </main>
    </div>
  );
}

// ⭐ YEH LINE ZAROORI HAI - DEFAULT EXPORT
export default App;