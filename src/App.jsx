import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

// Read saved expenses from the browser when the app starts
function loadExpenses() {
  try {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [expenses, setExpenses] = useState(loadExpenses);
  const [editing, setEditing] = useState(null);

  // Save every time the list changes
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function saveExpense(expense) {
    if (editing) {
      setExpenses(expenses.map((e) => (e.id === expense.id ? expense : e)));
      setEditing(null);
    } else {
      setExpenses([...expenses, { ...expense, id: crypto.randomUUID() }]);
    }
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((e) => e.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  return (
    <main>
      <h1>Expense Tracker</h1>
      <ExpenseForm key={editing?.id ?? "new"} editing={editing} onSave={saveExpense} />
      <Summary expenses={expenses} />
      <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={deleteExpense} />
    </main>
  );
}
