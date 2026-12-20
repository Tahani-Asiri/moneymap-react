import { useState, useEffect } from "react";
import "./App.css";

const categories = [
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Other",
];

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("moneymap-expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [filterCategory, setFilterCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "moneymap-expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  function handleAddExpense(expense) {
    setExpenses((prev) => [...prev, expense]);
  }

  function handleDeleteExpense(id) {
    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );

    if (editingExpense?.id === id) {
      setEditingExpense(null);
    }
  }

  function handleEditExpense(expense) {
    setEditingExpense(expense);
  }

  function handleUpdateExpense(updatedExpense) {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === updatedExpense.id
          ? updatedExpense
          : expense
      )
    );

    setEditingExpense(null);
  }

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const filteredExpenses = expenses.filter((expense) => {
    const matchesCategory =
      filterCategory === "All" ||
      expense.category === filterCategory;

    const matchesSearch = expense.description
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortBy === "highest") return b.amount - a.amount;
    if (sortBy === "lowest") return a.amount - b.amount;

    if (sortBy === "newest")
      return new Date(b.date) - new Date(a.date);

    if (sortBy === "oldest")
      return new Date(a.date) - new Date(b.date);

    return 0;
  });

  return (
    <div className="app">
      <Header />

      <Summary total={total} />

      <ExpenseAnalytics
        expenses={expenses}
        total={total}
      />

      <ExpenseForm
        key={editingExpense?.id ?? "new"}
        onAddExpense={handleAddExpense}
        editingExpense={editingExpense}
        onUpdateExpense={handleUpdateExpense}
        onCancelEdit={() => setEditingExpense(null)}
      />

      <div className="expense-controls">
        <ExpenseSearch
          search={search}
          onSearchChange={setSearch}
        />

        <ExpenseFilter
          filterCategory={filterCategory}
          onFilterChange={setFilterCategory}
        />

        <ExpenseSort
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>

      <ExpenseList
        expenses={sortedExpenses}
        onDeleteExpense={handleDeleteExpense}
        onEditExpense={handleEditExpense}
      />

      <footer className="footer">
        <p>MoneyMap © 2026</p>
        <p>Manage your money. Build better habits.</p>
      </footer>
    </div>
  );
}

function Header() {
  return (
    <header>
      <h1>MoneyMap</h1>
      <p>Track your expenses and manage your money.</p>
    </header>
  );
}

function Summary({ total }) {
  return (
    <section className="summary">
      <h2>Total Expenses</h2>
      <h1>{total.toFixed(2)} SAR</h1>
    </section>
  );
}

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

function ExpenseForm({
  onAddExpense,
  editingExpense,
  onUpdateExpense,
  onCancelEdit,
}) {
  const [description, setDescription] = useState(
    editingExpense?.description ?? ""
  );

  const [amount, setAmount] = useState(
    editingExpense?.amount ?? ""
  );

  const [category, setCategory] = useState(
    editingExpense?.category ?? "Food"
  );

  const [date, setDate] = useState(
    editingExpense?.date ?? ""
  );

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !description.trim() ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !date
    )
      return;

    const expense = {
      id: editingExpense?.id ?? crypto.randomUUID(),
      description: description.trim(),
      amount: Number(amount),
      category,
      date,
    };

    if (editingExpense) {
      onUpdateExpense(expense);
    } else {
      onAddExpense(expense);
    }

    setDescription("");
    setAmount("");
    setCategory("Food");
    setDate("");
  }

  return (
    <form id="expense-form" onSubmit={handleSubmit}>
      <h2>
        {editingExpense ? "Edit Expense" : "Add Expense"}
      </h2>

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Amount"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">
        {editingExpense ? "Save Changes" : "Add Expense"}
      </button>

      {editingExpense && (
        <button
          type="button"
          className="cancel-btn"
          onClick={onCancelEdit}
        >
          Cancel Edit
        </button>
      )}
    </form>
  );
}

function ExpenseSearch({ search, onSearchChange }) {
  return (
    <section className="filter-section search-section">
      <h2>Search Expenses</h2>

      <input
        type="search"
        placeholder="Search by description..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </section>
  );
}

function ExpenseFilter({ filterCategory, onFilterChange }) {
  return (
    <section className="filter-section">
      <h2>Filter Expenses</h2>

      <select
        value={filterCategory}
        onChange={(e) => onFilterChange(e.target.value)}
      >
        <option value="All">All Categories</option>

        {categories.map((category) => (
          <option key={category}>{category}</option>
        ))}
      </select>
    </section>
  );
}

function ExpenseSort({ sortBy, onSortChange }) {
  return (
    <section className="filter-section">
      <h2>Sort Expenses</h2>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="default">Default Order</option>
        <option value="highest">Highest Amount</option>
        <option value="lowest">Lowest Amount</option>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
    </section>
  );
}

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

export default App;