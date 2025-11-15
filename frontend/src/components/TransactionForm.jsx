// frontend/src/components/TransactionForm.jsx

import { useState } from 'react';

function TransactionForm({ onAddTransaction }) {
  // Form ke fields ke liye state
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [type, setType] = useState('expense');

  // Form submit hone par yeh chalega
  const handleSubmit = (e) => {
    e.preventDefault(); // Page reload nahi hoga

    // Validation
    if (!title || !amount) {
      alert('Title aur Amount zaroori hain!');
      return;
    }

    // Naya transaction object banao
    const newTransaction = {
      title,
      amount: parseFloat(amount),
      category,
      type
    };

    // Parent component ko bhejo (App.jsx)
    onAddTransaction(newTransaction);

    // Form ko reset karo
    setTitle('');
    setAmount('');
    setCategory('Food');
    setType('expense');
  };

  return (
    <div className="form-container">
      <h2>Naya Transaction Add Karo</h2>
      <form onSubmit={handleSubmit}>
        
        {/* Title Input */}
        <div className="form-group">
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Grocery, Shopping etc"
          />
        </div>

        {/* Amount Input */}
        <div className="form-group">
          <label>Amount:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder=" 500"
            min="0"
          />
        </div>

        {/* Category Dropdown */}
        <div className="form-group">
          <label>Category:</label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Food">Food</option>
            <option value="Rent">Rent</option>
            <option value="Shopping">Shopping</option>
            <option value="Transport">Transport</option>
            <option value="Salary">Salary</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Type Radio Buttons */}
        <div className="form-group">
          <label>Type:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                value="income"
                checked={type === 'income'}
                onChange={(e) => setType(e.target.value)}
              />
              Income
            </label>
            <label>
              <input
                type="radio"
                value="expense"
                checked={type === 'expense'}
                onChange={(e) => setType(e.target.value)}
              />
              Expense 
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn-primary">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;