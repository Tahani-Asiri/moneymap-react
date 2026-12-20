function Summary({ total }) {
  return (
    <section className="summary">
      <h2>Total Expenses</h2>
      <h1>{total.toFixed(2)} SAR</h1>
    </section>
  );
}

export default Summary;