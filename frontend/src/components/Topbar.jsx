import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Topbar({ title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #145ec2, #0a3270)",
        padding: "16px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "white",
      }}
    >
      <div>
        <div style={{ fontSize: 22, fontWeight: 800 }}>✈ Swara Travels</div>
        <div style={{ fontSize: 13, opacity: 0.85 }}>{title}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 14 }}>
          Hi, <strong>{user?.fullName}</strong>{" "}
          <span
            style={{
              background: "rgba(255,255,255,0.2)",
              padding: "2px 10px",
              borderRadius: 12,
              fontSize: 11,
              marginLeft: 6,
            }}
          >
            {user?.role}
          </span>
        </span>
        <button className="btn btn-danger" style={{ padding: "8px 16px" }} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
