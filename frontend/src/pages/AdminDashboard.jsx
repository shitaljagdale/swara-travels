import { useEffect, useState } from "react";
import api from "../api/api";
import Topbar from "../components/Topbar";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [cities, setCities] = useState([]);
  const [filters, setFilters] = useState({ passenger: "", from: "All", to: "All", status: "All" });

  useEffect(() => {
    api.get("/cities").then((res) => setCities(res.data));
    loadStats();
    loadBookings();
  }, []);

  function loadStats() {
    api.get("/admin/stats").then((res) => setStats(res.data));
  }

  function loadBookings(activeFilters = filters) {
    const params = {};
    if (activeFilters.passenger) params.passenger = activeFilters.passenger;
    if (activeFilters.from !== "All") params.from = activeFilters.from;
    if (activeFilters.to !== "All") params.to = activeFilters.to;
    if (activeFilters.status !== "All") params.status = activeFilters.status;
    api.get("/bookings", { params }).then((res) => setBookings(res.data));
  }

  function updateFilter(field, value) {
    setFilters((f) => ({ ...f, [field]: value }));
  }

  function search() {
    loadBookings(filters);
  }

  function resetFilters() {
    const cleared = { passenger: "", from: "All", to: "All", status: "All" };
    setFilters(cleared);
    loadBookings(cleared);
  }

  async function cancelBooking(id) {
    if (!window.confirm(`Cancel booking #${id}?`)) return;
    await api.patch(`/bookings/${id}/cancel`);
    loadBookings();
    loadStats();
  }

  async function deleteBooking(id) {
    if (!window.confirm(`Permanently delete booking #${id}? This cannot be undone.`)) return;
    await api.delete(`/bookings/${id}`);
    loadBookings();
    loadStats();
  }

  return (
    <div style={{ minHeight: "100vh", background: "#eef3fb" }}>
      <Topbar title="Admin Dashboard" />
      <div style={{ padding: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginBottom: 22 }}>
          <StatCard label="Total Bookings" value={stats?.totalBookings ?? "-"} color="linear-gradient(135deg,#2b86e8,#145ec2)" />
          <StatCard label="Total Seats Booked" value={stats?.totalSeats ?? "-"} color="linear-gradient(135deg,#1cc4b7,#008f82)" />
          <StatCard
            label="Total Revenue"
            value={stats ? `Rs. ${stats.totalRevenue.toFixed(0)}` : "-"}
            color="linear-gradient(135deg,#9b59d0,#7b1fa2)"
          />
          <StatCard label="Cancelled Bookings" value={stats?.cancelledBookings ?? "-"} color="linear-gradient(135deg,#ff5c5c,#d32f2f)" />
        </div>

        <div className="card" style={{ padding: 20, marginBottom: 20, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <strong style={{ color: "#145ec2" }}>Search / Filter:</strong>
          <input
            className="input"
            style={{ width: 180 }}
            placeholder="Passenger name"
            value={filters.passenger}
            onChange={(e) => updateFilter("passenger", e.target.value)}
          />
          <select className="input" style={{ width: 140 }} value={filters.from} onChange={(e) => updateFilter("from", e.target.value)}>
            <option>All</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select className="input" style={{ width: 140 }} value={filters.to} onChange={(e) => updateFilter("to", e.target.value)}>
            <option>All</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select className="input" style={{ width: 140 }} value={filters.status} onChange={(e) => updateFilter("status", e.target.value)}>
            <option>All</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
          <button className="btn btn-primary" onClick={search}>Search</button>
          <button className="btn btn-grey" onClick={resetFilters}>Reset</button>
        </div>

        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "linear-gradient(135deg, #145ec2, #0a3270)", color: "white" }}>
                {["ID", "Passenger", "From", "To", "Travel Date", "Booked On", "Seats", "Total Fare", "Status", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "12px 14px", textAlign: "left", fontSize: 13 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, i) => (
                <tr
                  key={b.id}
                  style={{
                    background: b.status === "CANCELLED" ? "#fdecec" : i % 2 === 0 ? "white" : "#eef5fd",
                  }}
                >
                  <td style={cell}>{b.id}</td>
                  <td style={cell}>{b.passengerName}</td>
                  <td style={cell}>{b.fromCity}</td>
                  <td style={cell}>{b.toCity}</td>
                  <td style={cell}>{b.travelDate}</td>
                  <td style={cell}>{new Date(b.bookedOn).toLocaleString()}</td>
                  <td style={cell}>{b.seats}</td>
                  <td style={cell}>Rs. {(b.farePerSeat * b.seats).toFixed(2)}</td>
                  <td style={cell}>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: 10,
                        color: "white",
                        background: b.status === "CANCELLED" ? "#d32f2f" : "#2ecc71",
                      }}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td style={cell}>
                    <div style={{ display: "flex", gap: 6 }}>
                      {b.status !== "CANCELLED" && (
                        <button className="btn btn-danger" style={{ padding: "6px 10px", fontSize: 12 }} onClick={() => cancelBooking(b.id)}>
                          Cancel
                        </button>
                      )}
                      <button className="btn btn-grey" style={{ padding: "6px 10px", fontSize: 12 }} onClick={() => deleteBooking(b.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={10} style={{ padding: 20, textAlign: "center", color: "#888" }}>
                    No bookings match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const cell = { padding: "10px 14px", fontSize: 13.5, borderBottom: "1px solid #e7edf6" };

function StatCard({ label, value, color }) {
  return (
    <div className="card" style={{ background: color, color: "white", padding: "20px 16px", textAlign: "center" }}>
      <div style={{ fontSize: 28, fontWeight: 800 }}>{value}</div>
      <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4, fontWeight: 600 }}>{label}</div>
    </div>
  );
}
