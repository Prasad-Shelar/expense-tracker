import { useState } from "react";

const empty = { title: "", amount: "", category: "Food", date: "" };

export default function ExpenseForm({ editing, onSave }) {
  const [form, setForm] = useState(editing || empty);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    onSave({ ...form, amount: Number(form.amount) });
    setForm(empty);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" aria-label="Title" placeholder="What did you spend on?" value={form.title} onChange={handleChange} required />
      <input name="amount" aria-label="Amount" type="number" min="0.01" step="0.01" placeholder="Amount (₹)" value={form.amount} onChange={handleChange} required />
      <select name="category" aria-label="Category" value={form.category} onChange={handleChange}>
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Other</option>
      </select>
      <input name="date" aria-label="Date" type="date" value={form.date} onChange={handleChange} required />
      <button type="submit">{editing ? "Update expense" : "Add expense"}</button>
    </form>
  );
}
