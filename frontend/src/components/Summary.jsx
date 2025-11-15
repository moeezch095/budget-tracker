// frontend/src/components/Summary.jsx

function Summary({ transactions }) {
  // Total income calculate karo
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  // Total expense calculate karo
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Balance calculate karo (income - expense)
  const balance = totalIncome - totalExpense;

  return (
    <div className="summary-container">
      <h2>Financial Summary</h2>
      
      <div className="summary-cards">
        {/* Income Card */}
        <div className="summary-card income">
          <h3>Total Income</h3>
          <p className="amount">Rs. {totalIncome.toFixed(2)}</p>
          <span className="label"></span>
        </div>

        {/* Expense Card */}
        <div className="summary-card expense">
          <h3>Total Expense</h3>
          <p className="amount">Rs. {totalExpense.toFixed(2)}</p>
          <span className="label"></span>
        </div>

        {/* Balance Card */}
        <div className={`summary-card balance ${balance >= 0 ? 'positive' : 'negative'}`}>
          <h3>Balance</h3>
          <p className="amount">Rs. {balance.toFixed(2)}</p>
          <span className="label">
            {balance >= 0 ? 'Bachay Hue' : 'Deficit'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Summary;