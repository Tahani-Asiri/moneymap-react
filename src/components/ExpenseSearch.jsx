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

export default ExpenseSearch;