// frontend/src/components/TransactionList.jsx

function TransactionList({ transactions, onDelete }) {
  // Date ko readable format mein convert karo
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="list-container">
      <h2>📋 Sare Transactions</h2>
      
      {transactions.length === 0 ? (
        <div className="empty-state">
          <p className="empty-message">Abhi koi transaction nahi hai!</p>
          <p className="empty-hint">Upar se naya transaction add karo</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr 
                  key={transaction._id}
                  className={transaction.type === 'income' ? 'income-row' : 'expense-row'}
                >
                  <td className="title-cell">{transaction.title}</td>
                  <td className="amount-cell">
                    <span className={transaction.type === 'income' ? 'income-amount' : 'expense-amount'}>
                      {transaction.type === 'income' ? '+' : '-'} 
                      Rs. {transaction.amount.toFixed(2)}
                    </span>
                  </td>
                  <td>
                    <span className="category-badge">
                      {transaction.category}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${transaction.type}`}>
                      {transaction.type === 'income' ? '💰 income' : '💸 Expense'}
                    </span>
                  </td>
                  <td className="date-cell">
                    {formatDate(transaction.createdAt)}
                  </td>
                  <td>
                    <button 
                      className="btn-delete"
                      onClick={() => onDelete(transaction._id)}
                      title="Delete transaction"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TransactionList;