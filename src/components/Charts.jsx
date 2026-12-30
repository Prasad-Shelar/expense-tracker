import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { categories, colors } from "../storage";

export default function Charts({ expenses }) {
  if (expenses.length === 0) return <div className="card">Add an expense to see your charts.</div>;

  const sum = (list) => list.reduce((s, e) => s + e.amount, 0);
  const byCategory = categories
    .map((name, i) => ({ name, total: sum(expenses.filter((e) => e.category === name)), color: colors[i] }))
    .filter((c) => c.total > 0);
  const byDay = [...new Set(expenses.map((e) => e.date))].sort().slice(-7)
    .map((date) => ({ day: date.slice(5).split("-").reverse().join("/"), total: sum(expenses.filter((e) => e.date === date)) }));

  return (
    <div className="charts">
      <div className="card">
        <h3>By category</h3>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={byCategory} dataKey="total" nameKey="name" innerRadius={50} outerRadius={80}>
              {byCategory.map((c) => <Cell key={c.name} fill={c.color} />)}
            </Pie>
            <Tooltip /><Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="card">
        <h3>Last 7 spending days</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byDay}><XAxis dataKey="day" /><YAxis width={45} /><Tooltip /><Bar dataKey="total" fill="#6d5efc" radius={6} /></BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
