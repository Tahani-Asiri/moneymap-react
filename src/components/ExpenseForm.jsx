import { useState } from "react";
import { categories } from "../data/categories";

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

export default ExpenseForm;