import { useState } from "react";
import { read } from "../storage";

// Demo login: accounts live only in this browser. Not real security.
async function hash(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function Login({ onLogin }) {
  const [signup, setSignup] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const users = read("users", {});
    const id = name.trim().toLowerCase();
    const hashed = await hash(password);
    if (!id) return setError("Enter a username.");
    if (signup) {
      if (users[id]) return setError("That username is taken. Log in instead.");
      localStorage.setItem("users", JSON.stringify({ ...users, [id]: hashed }));
    } else if (users[id] !== hashed) {
      return setError("Wrong username or password. New here? Create an account.");
    }
    onLogin(id);
  }

  return (
    <div className="login">
      <form className="card" onSubmit={submit}>
        <h1>💰 SpendWise</h1>
        <p>{signup ? "Create your account" : "Welcome back"}</p>
        <input placeholder="Username" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="password" placeholder="Password" minLength="4" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="error">{error}</p>}
        <button>{signup ? "Sign up" : "Log in"}</button>
        <button type="button" className="link" onClick={() => { setSignup(!signup); setError(""); }}>
          {signup ? "I already have an account" : "Create an account"}
        </button>
      </form>
    </div>
  );
}
