import { useEffect, useState } from "react";
import api from "../api/api";
import Topbar from "../components/Topbar";

const emptyForm = { id: null, passengerName: "", fromCity: "Pune", toCity: "Mumbai", travelDate: "", seats: 1 };

export default function UserDashboard() {
  const [cities, setCities] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [fare, setFare] = useState(0);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/cities").then((res) => setCities(res.data));
    loadBookings();
  }, []);

  useEffect(() => {
    if (form.fromCity && form.toCity && form.fromCity !== form.toCity) {
      api.get("/fare", { params: { from: form.fromCity, to: form.toCity } }).then((res) => setFare(res.data.farePerSeat));
    } else {
      setFare(0);
    }
  }, [form.fromCity, form.toCity]);

  function loadBookings() {
    api.get("/bookings/mine").then((res) => setBookings(res.data));
  }

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    if (form.fromCity === form.toCity) {
      setMessage({ type: "error", text: "From and To cities cannot be the same." });
      return;
    }
    setLoading(true);
    try {
      const payload = {
        passengerName: form.passengerName,
        fromCity: form.fromCity,
        toCity: form.toCity,
        travelDate: form.travelDate,
        seats: Number(form.seats),
      };
      if (form.id) {
        await api.put(`/bookings/${form.id}`, payload);
        setMessage({ type: "success", text: "Booking updated successfully." });
      } else {
        const res = await api.post("/bookings", payload);
        setMessage({
          type: "success",
          text: `Booking confirmed! ID #${res.data.id} — Total: Rs. ${(res.data.farePerSeat * res.data.seats).toFixed(2)}`,
        });
      }
      setForm(emptyForm);
      loadBookings();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Something went wrong." });
    } finally {
      setLoading(false);
    }
  }

  function editBooking(b) {
    setForm({
      id: b.id,
      passengerName: b.passengerName,
      fromCity: b.fromCity,
      toCity: b.toCity,
      travelDate: b.travelDate,
      seats: b.seats,
    });
    setMessage(null);
  }

  async function cancelBooking(id) {
    if (!window.confirm("Cancel this booking?")) return;
    await api.patch(`/bookings/${id}/cancel`);
    loadBookings();
  }

  const total = fare * Number(form.seats || 0);

  return (
    <div style={{ minHeight: "100vh", background: "#eef3fb" }}>
      <Topbar title="User Dashboard" />
      <div style={{ padding: 28, display: "grid", gridTemplateColumns: "380px 1fr", gap: 24, alignItems: "start" }}>
        <div className="card" style={{ padding: 26 }}>
          <h2 style={{ marginTop: 0, color: "#145ec2" }}>{form.id ? "Edit Booking" : "Book a Ticket"}</h2>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <input
              className="input"
              placeholder="Passenger Name"
              value={form.passengerName}
              onChange={(e) => update("passengerName", e.target.value)}
              required
            />
            <div style={{ display: "flex", gap: 10 }}>
              <select className="input" value={form.fromCity} onChange={(e) => update("fromCity", e.target.value)}>
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select className="input" value={form.toCity} onChange={(e) => update("toCity", e.target.value)}>
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <input
              className="input"
              type="date"
              value={form.travelDate}
              onChange={(e) => update("travelDate", e.target.value)}
              required
            />
            <input
              className="input"
              type="number"
              min={1}
              max={10}
              value={form.seats}
              onChange={(e) => update("seats", e.target.value)}
              required
            />

            <div
              style={{
                background: form.fromCity === form.toCity ? "#fde2e2" : "#e3f8ee",
                color: form.fromCity === form.toCity ? "#d32f2f" : "#1e9e58",
                padding: "12px 14px",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              {form.fromCity === form.toCity
                ? "Select different From / To cities"
                : `Rs. ${fare.toFixed(2)} / seat  ×  ${form.seats || 0}  =  Rs. ${total.toFixed(2)} total`}
            </div>

            {message && (
              <div style={{ color: message.type === "error" ? "#d32f2f" : "#1e9e58", fontWeight: 600, fontSize: 13 }}>
                {message.text}
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-accent" type="submit" disabled={loading} style={{ flex: 1 }}>
                {loading ? "Saving..." : form.id ? "Update Booking" : "Confirm Booking"}
              </button>
              {form.id && (
                <button type="button" className="btn btn-grey" onClick={() => setForm(emptyForm)}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card" style={{ padding: 26 }}>
          <h2 style={{ marginTop: 0, color: "#145ec2" }}>My Bookings</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {bookings.length === 0 && <p style={{ color: "#888" }}>No bookings yet. Book your first ticket!</p>}
            {bookings.map((b) => (
              <div
                key={b.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 18px",
                  borderRadius: 12,
                  background: b.status === "CANCELLED" ? "#fdecec" : "#f3f8ff",
                  border: `1px solid ${b.status === "CANCELLED" ? "#f5c2c2" : "#cfe1fb"}`,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700 }}>
                    #{b.id} · {b.fromCity} → {b.toCity}
                  </div>
                  <div style={{ fontSize: 13, color: "#666" }}>
                    {b.passengerName} · {b.travelDate} · {b.seats} seat(s) · Rs. {(b.farePerSeat * b.seats).toFixed(2)}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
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
                  {b.status !== "CANCELLED" && (
                    <>
                      <button className="btn btn-primary" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => editBooking(b)}>
                        Edit
                      </button>
                      <button className="btn btn-danger" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => cancelBooking(b.id)}>
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
