export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) return <p>No expenses yet. Add your first one above.</p>;

  return (
    <ul>
      {expenses.map((e) => (
        <li key={e.id}>
          <div>
            <strong>{e.title}</strong>
            <small>{e.category}, {e.date}</small>
          </div>
          <span>₹{e.amount.toLocaleString("en-IN")}</span>
          <button onClick={() => onEdit(e)}>Edit</button>
          <button className="danger" onClick={() => onDelete(e.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
