import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Summary({ expenses }) {
  // Add up the amounts for each category
  const totals = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });

  const data = Object.entries(totals).map(([category, total]) => ({ category, total }));
  const grandTotal = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <section>
      <h2>Total spent: ₹{grandTotal.toLocaleString("en-IN")}</h2>
      {data.length > 0 && (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#0f766e" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}
