import { useState } from "react";
import { useSaved, rupees, today } from "../storage";

export default function Split({ user, onExpense }) {
  const [splits, setSplits] = useSaved(`splits:${user}`, []);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [friends, setFriends] = useState("");

  const names = friends.split(",").map((n) => n.trim()).filter(Boolean);
  const share = Math.round((Number(amount) / (names.length + 1)) * 100) / 100;
  const owed = splits.flatMap((s) => s.people).filter((p) => !p.paid).reduce((t, p) => t + p.owes, 0);

  function submit(e) {
    e.preventDefault();
    if (!names.length) return;
    setSplits([{ id: crypto.randomUUID(), title, total: Number(amount), people: names.map((name) => ({ name, owes: share, paid: false })) }, ...splits]);
    // Only your own share counts as your spending
    const mine = Math.round((Number(amount) - share * names.length) * 100) / 100;
    onExpense({ title: `${title} (my share)`, amount: mine, category: "Other", date: today() });
    setTitle(""); setAmount(""); setFriends("");
  }

  const toggle = (id, i) => setSplits(splits.map((s) => s.id !== id ? s :
    { ...s, people: s.people.map((p, j) => (j === i ? { ...p, paid: !p.paid } : p)) }));

  return (
    <>
      <form className="card" onSubmit={submit}>
        <h3>Split a bill you paid</h3>
        <input placeholder="What was it? e.g. Dinner" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="number" min="1" step="0.01" placeholder="Total amount (₹)" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <input placeholder="Friends, separated by commas" value={friends} onChange={(e) => setFriends(e.target.value)} required />
        {names.length > 0 && amount && <p>Each person pays about {rupees(share)} (including you)</p>}
        <button>Split equally</button>
      </form>
      <div className="card">Friends owe you <b>{rupees(owed)}</b></div>
      {splits.map((s) => (
        <div className="card" key={s.id}>
          <div className="item"><b className="grow">{s.title}: {rupees(s.total)}</b>
            <button className="danger" onClick={() => setSplits(splits.filter((x) => x.id !== s.id))}>Remove</button></div>
          {s.people.map((p, i) => (
            <label className="item" key={i}>
              <input type="checkbox" checked={p.paid} onChange={() => toggle(s.id, i)} />
              <span className="grow">{p.name}</span><span>{p.paid ? "Paid ✅" : `Owes ${rupees(p.owes)}`}</span>
            </label>
          ))}
        </div>
      ))}
    </>
  );
}
