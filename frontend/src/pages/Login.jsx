import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(username, password);
      navigate(user.role === "ADMIN" ? "/admin" : "/user");
    } catch (err) {
      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  }

  function quickFill(u, p) {
    setUsername(u);
    setPassword(p);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0a3270, #1c60ae 45%, #ff8c2f)",
      }}
    >
      <div className="card" style={{ width: 400, padding: "40px 36px" }}>
        <h1 style={{ textAlign: "center", color: "#145ec2", margin: 0, fontSize: 30 }}>
          ✈ Swara Travels
        </h1>
        <p style={{ textAlign: "center", color: "#888", marginTop: 6 }}>
          Sign in to manage your journeys
        </p>

        <form onSubmit={handleSubmit} style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
          <input
            className="input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <div style={{ color: "#d32f2f", fontSize: 13, fontWeight: 600 }}>{error}</div>}
          <button className="btn btn-primary" type="submit" disabled={loading} style={{ marginTop: 6 }}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <button className="btn btn-teal" style={{ flex: 1, fontSize: 12 }} onClick={() => quickFill("admin", "admin123")}>
            Demo Admin
          </button>
          <button className="btn btn-accent" style={{ flex: 1, fontSize: 12 }} onClick={() => quickFill("user", "user123")}>
            Demo User
          </button>
        </div>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 14 }}>
          New here? <Link to="/register" style={{ color: "#145ec2", fontWeight: 700 }}>Create an account</Link>
        </p>
      </div>
    </div>
  );
}
