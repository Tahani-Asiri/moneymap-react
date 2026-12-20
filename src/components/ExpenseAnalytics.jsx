import { categories } from "../data/categories";

function ExpenseAnalytics({ expenses, total }) {
  const count = expenses.length;

  const highest = count
    ? Math.max(...expenses.map((expense) => expense.amount))
    : 0;

  const highestExpense = expenses.find(
    (expense) => expense.amount === highest
  );

  const average = count ? total / count : 0;

  return (
    <section className="analytics">
      <h2>Expense Analytics</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Transactions</p>
          <h3>{count}</h3>
        </div>

        <div className="stat-card">
          <p>Highest Expense</p>
          <h3>{highest.toFixed(2)} SAR</h3>
          <small>{highestExpense?.description}</small>
        </div>

        <div className="stat-card">
          <p>Average Expense</p>
          <h3>{average.toFixed(2)} SAR</h3>
        </div>
      </div>

      <div className="category-chart">
        <h2>Expenses by Category</h2>

        {categories.map((category) => {
          const categoryTotal = expenses
            .filter((expense) => expense.category === category)
            .reduce((sum, expense) => sum + expense.amount, 0);

          const percentage =
            total > 0 ? (categoryTotal / total) * 100 : 0;

          return (
            <div className="category-row" key={category}>
              <div className="category-info">
                <span>{category}</span>
                <strong>
                  {categoryTotal.toFixed(2)} SAR
                  {" · "}
                  {percentage.toFixed(1)}%
                </strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ExpenseAnalytics;