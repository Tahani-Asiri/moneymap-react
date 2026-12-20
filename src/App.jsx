import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import Summary from "./components/Summary";
import ExpenseAnalytics from "./components/ExpenseAnalytics";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseSearch from "./components/ExpenseSearch";
import ExpenseFilter from "./components/ExpenseFilter";
import ExpenseSort from "./components/ExpenseSort";
import ExpenseList from "./components/ExpenseList";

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

export default App;