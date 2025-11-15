// frontend/src/components/CategoryChart.jsx

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

function CategoryChart({ transactions }) {
  // Sirf expenses ko filter karo
  const expenses = transactions.filter(t => t.type === 'expense');

  // Category ke hisaab se group karo
  const categoryData = {};
  
  expenses.forEach(transaction => {
    if (categoryData[transaction.category]) {
      categoryData[transaction.category] += transaction.amount;
    } else {
      categoryData[transaction.category] = transaction.amount;
    }
  });

  // Chart ke liye data format karo
  const chartData = Object.keys(categoryData).map(category => ({
    name: category,
    value: categoryData[category]
  }));

  // Different colors for different categories
  const COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'];

  return (
    <div className="chart-container">
      <h2>Expense Breakdown by Category</h2>
      
      {chartData.length === 0 ? (
        <p className="empty-message">Abhi koi expense nahi hai!</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `Rs. ${value.toFixed(2)}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default CategoryChart;