import { useState } from "react";
import { useSaved, read, rupees, today } from "../storage";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import Charts from "./Charts";
import Split from "./Split";

export default function Dashboard({ user, dark, setDark, onLogout }) {
  // Expenses from your first version are moved into the first account
  const [expenses, setExpenses] = useSaved(`expenses:${user}`, Object.keys(read("users", {})).length === 1 ? read("expenses", []) : []);
  const [budget, setBudget] = useSaved(`budget:${user}`, 5000);
  const [tab, setTab] = useState("Overview");
  const [editing, setEditing] = useState(null);

  const month = today().slice(0, 7);
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const monthly = expenses.filter((e) => e.date.startsWith(month)).reduce((s, e) => s + e.amount, 0);
  const used = budget > 0 ? (monthly / budget) * 100 : 0;

  function save(expense) {
    setExpenses((list) => expense.id
      ? list.map((e) => (e.id === expense.id ? expense : e))
      : [...list, { ...expense, id: crypto.randomUUID() }]);
    setEditing(null);
  }

  return (
    <main>
      <header>
        <h2>Hi, {user} 👋</h2>
        <button onClick={() => setDark(!dark)}>{dark ? "☀️ Light" : "🌙 Dark"}</button>
        <button onClick={onLogout}>Log out</button>
      </header>

      <nav>
        {["Overview", "Expenses", "Split"].map((t) => (
          <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>
        ))}
      </nav>

      {tab === "Overview" && (
        <>
          <div className="stats">
            <div className="card">This month<b>{rupees(monthly)}</b></div>
            <div className="card">All time<b>{rupees(total)}</b></div>
            <div className="card">Left in budget<b>{rupees(budget - monthly)}</b></div>
          </div>
          <div className="card">
            <label>Monthly budget ₹ <input type="number" min="0" value={budget} onChange={(e) => setBudget(Number(e.target.value))} /></label>
            <div className="bar"><div style={{ width: `${Math.min(used, 100)}%`, background: used > 90 ? "#ef4444" : "#12b5a5" }} /></div>
            <small>{used.toFixed(0)}% used{used > 100 && ". You are over budget!"}</small>
          </div>
          <Charts expenses={expenses} />
        </>
      )}

      {tab === "Expenses" && (
        <>
          <ExpenseForm key={editing?.id ?? "new"} editing={editing} onSave={save} />
          <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={(id) => {
            if (!window.confirm("Delete this expense?")) return;
            setExpenses(expenses.filter((e) => e.id !== id));
            if (editing?.id === id) setEditing(null);
          }} />
        </>
      )}

      {tab === "Split" && <Split user={user} onExpense={save} />}
    </main>
  );
}
