import { categories } from "../data/categories";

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

export default ExpenseFilter;