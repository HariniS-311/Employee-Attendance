import { useState } from "react";

const API = "http://localhost:5000";

export default function App() {
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (!res.ok) return alert("Login failed");

    const data = await res.json();
    setUser(data);
  };

  const checkIn = async () => {
    await fetch(`${API}/api/attendance/checkin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id })
    });
    alert("Checked In");
  };

  const checkOut = async () => {
    await fetch(`${API}/api/attendance/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id })
    });
    alert("Checked Out");
  };

  const loadHistory = async () => {
    const res = await fetch(`${API}/api/attendance/my-history/${user.id}`);
    const data = await res.json();
    setHistory(data);
  };

  const loadAll = async () => {
    const res = await fetch(`${API}/api/attendance/all`);
    const data = await res.json();
    setHistory(data);
  };
  background: "linear-gradient(135deg,#667eea,#764ba2)"


  if (!user) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={{ marginBottom: 20 }}>Employee Attendance</h2>

          <input
            style={styles.input}
            placeholder="Email"
            onChange={e => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
          />

          <button style={styles.primaryBtn} onClick={login}>
            Login
          </button>

          <p style={styles.hint}>
            Employee: emp@test.com / 123 <br />
            Manager: manager@test.com / 123
          </p>
        </div>
      </div>
    );
  }
background: "linear-gradient(135deg, #2193b0, #6dd5ed)"

  return (
    <div style={styles.dashboard}>
      <h2>Welcome {user.name}</h2>
      <p>Role: {user.role}</p>

      <div style={{ marginBottom: 20 }}>
        {user.role === "employee" && (
          <>
            <button style={styles.primaryBtn} onClick={checkIn}>
              Check In
            </button>{" "}
            <button style={styles.secondaryBtn} onClick={checkOut}>
              Check Out
            </button>{" "}
            <button style={styles.secondaryBtn} onClick={loadHistory}>
              My History
            </button>
          </>
        )}

        {user.role === "manager" && (
          <button style={styles.primaryBtn} onClick={loadAll}>
            View All Attendance
          </button>
        )}
      </div>

      <h3>Attendance Records</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>User ID</th>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {history.map(r => (
            <tr key={r.id}>
              <td>{r.userId}</td>
              <td>{r.date}</td>
              <td>{r.checkIn}</td>
              <td>{r.checkOut || "-"}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
background: "linear-gradient(135deg, #2193b0, #6dd5ed)"

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    fontFamily: "Arial"
  },

  card: {
    background: "white",
    padding: 40,
    borderRadius: 12,
    width: 320,
    textAlign: "center",
    boxShadow: "0 15px 40px rgba(0,0,0,0.2)"
  },

  input: {
    width: "100%",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 14
  },

  primaryBtn: {
    width: "100%",
    padding: 12,
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontSize: 16,
    cursor: "pointer",
    marginBottom: 10
  },

  secondaryBtn: {
    padding: "10px 16px",
    background: "#eee",
    border: "none",
    borderRadius: 6,
    cursor: "pointer"
  },

  hint: {
    marginTop: 15,
    fontSize: 12,
    color: "#666"
  },

  dashboard: {
    padding: 40,
    fontFamily: "Arial"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 20
  }
};
