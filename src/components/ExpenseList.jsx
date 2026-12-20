function ExpenseList({
  expenses,
  onDeleteExpense,
  onEditExpense,
}) {
  return (
    <section className="expense-list">
      <h2>Expense History</h2>

      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        expenses.map((expense) => (
          <div className="expense-item" key={expense.id}>
            <h3>{expense.description}</h3>
            <p>{expense.category}</p>
            <p>{expense.date}</p>
            <strong>{expense.amount.toFixed(2)} SAR</strong>

            <div className="expense-actions">
              <button
                className="edit-btn"
                onClick={() => {
                  onEditExpense(expense);

                  document
                    .getElementById("expense-form")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });
                }}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => onDeleteExpense(expense.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </section>
  );
}

export default ExpenseList;