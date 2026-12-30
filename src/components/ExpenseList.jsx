import { useState } from "react";
import { categories, rupees } from "../storage";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const shown = expenses
    .filter((e) => e.title.toLowerCase().includes(search.toLowerCase()))
    .filter((e) => category === "All" || e.category === category)
    .sort((a, b) => b.date.localeCompare(a.date));

  function download() {
    const rows = [["Date", "Title", "Category", "Amount"], ...shown.map((e) => [e.date, e.title, e.category, e.amount])];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    link.download = "expenses.csv";
    link.click();
  }

  return (
    <div className="card">
      <div className="row">
        <input placeholder="🔍 Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {["All", ...categories].map((c) => <option key={c}>{c}</option>)}
        </select>
        <button onClick={download}>Export CSV</button>
      </div>
      {shown.length === 0 && <p>No expenses to show.</p>}
      {shown.map((e) => (
        <div className="item" key={e.id}>
          <span className="grow"><b>{e.title}</b><br /><small>{e.category}, {e.date.split("-").reverse().join("-")}</small></span>
          <span>{rupees(e.amount)}</span>
          <button onClick={() => onEdit(e)}>Edit</button>
          <button className="danger" onClick={() => onDelete(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
