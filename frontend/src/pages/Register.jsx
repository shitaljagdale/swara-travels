import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await register(username, password, fullName);
      navigate(user.role === "ADMIN" ? "/admin" : "/user");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #7b1fa2, #1c60ae 55%, #ff8c2f)",
      }}
    >
      <div className="card" style={{ width: 400, padding: "40px 36px" }}>
        <h1 style={{ textAlign: "center", color: "#7b1fa2", margin: 0, fontSize: 28 }}>
          Create your account
        </h1>
        <p style={{ textAlign: "center", color: "#888", marginTop: 6 }}>
          Join Swara Travels as a traveller
        </p>

        <form onSubmit={handleSubmit} style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
          <input className="input" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          <input className="input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <div style={{ color: "#d32f2f", fontSize: 13, fontWeight: 600 }}>{error}</div>}
          <button className="btn btn-purple" type="submit" disabled={loading} style={{ marginTop: 6 }}>
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 14 }}>
          Already have an account? <Link to="/login" style={{ color: "#7b1fa2", fontWeight: 700 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
