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

export default ExpenseSort;
