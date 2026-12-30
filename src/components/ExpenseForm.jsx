import { useState } from "react";
import { categories, today } from "../storage";

export default function ExpenseForm({ editing, onSave }) {
  const empty = { title: "", amount: "", category: "Food", date: today() };
  const [form, setForm] = useState(editing || empty);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    onSave({ ...form, amount: Number(form.amount) });
    setForm(empty);
  }

  return (
    <form className="card" onSubmit={submit}>
      <input name="title" placeholder="What did you spend on?" value={form.title} onChange={change} required />
      <input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount (₹)" value={form.amount} onChange={change} required />
      <select name="category" value={form.category} onChange={change}>
        {categories.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input name="date" type="date" value={form.date} onChange={change} required />
      <button>{editing ? "Update expense" : "Add expense"}</button>
    </form>
  );
}
