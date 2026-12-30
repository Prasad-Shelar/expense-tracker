import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { useSaved } from "./storage";

export default function App() {
  const [user, setUser] = useSaved("currentUser", null);
  const [dark, setDark] = useSaved("dark", false);

  return (
    <div className={dark ? "app dark" : "app"}>
      {user ? (
        <Dashboard key={user} user={user} dark={dark} setDark={setDark} onLogout={() => setUser(null)} />
      ) : (
        <Login onLogin={setUser} />
      )}
    </div>
  );
}
