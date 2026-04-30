import { useState } from "react";
import axios from "axios";

function App() {
  //const API = "http://localhost:5000";
    const API = "http://team-task-manager-production-9328.up.railway.app";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const signup = async () => {
    await axios.post(`${API}/auth/signup`, {
      name: "User",
      email,
      password,
    });
    alert("Signup successful");
  };

  const login = async () => {
    const res = await axios.post(`${API}/auth/login`, {
      email,
      password,
    });
    localStorage.setItem("token", res.data.token);
    alert("Login successful");
  };

  const loadTasks = async () => {
    const res = await axios.get(`${API}/task`, {
      headers: { Authorization: localStorage.getItem("token") },
    });
    setTasks(res.data);
  };

  const addTask = async () => {
    await axios.post(
      `${API}/task`,
      { title },
      { headers: { Authorization: localStorage.getItem("token") } }
    );
    setTitle("");
    loadTasks();
  };

  return (
    <div style={styles.container}>
      <div style={styles.glass}>
        <h1 style={styles.heading}>✨ Task Manager</h1>

        {/* Auth */}
        <div style={styles.section}>
          <input
            style={styles.input}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <div>
            <button style={styles.primaryBtn} onClick={signup}>
              Signup
            </button>
            <button style={styles.secondaryBtn} onClick={login}>
              Login
            </button>
          </div>
        </div>

        {/* Add Task */}
        <div style={styles.section}>
          <input
            style={styles.input}
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div>
            <button style={styles.primaryBtn} onClick={addTask}>
              ➕ Add
            </button>
            <button style={styles.secondaryBtn} onClick={loadTasks}>
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Task List */}
        <div>
          {tasks.map((t) => (
            <div key={t._id} style={styles.taskCard}>
              <span>{t.title}</span>
              <span
                style={{
                  ...styles.badge,
                  background: t.status === "done" ? "#00c853" : "#ff9800",
                }}
              >
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #84fab0, #8fd3f4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  // Glass effect card
  glass: {
    backdropFilter: "blur(12px)",
    background: "rgba(255, 255, 255, 0.2)",
    padding: "30px",
    borderRadius: "20px",
    width: "360px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },

  section: {
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  },

  primaryBtn: {
    background: "#4CAF50",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "10px",
    marginRight: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },

  secondaryBtn: {
    background: "white",
    border: "1px solid #4CAF50",
    color: "#4CAF50",
    padding: "8px 12px",
    borderRadius: "10px",
    cursor: "pointer",
  },

  taskCard: {
    background: "rgba(255,255,255,0.7)",
    padding: "10px",
    borderRadius: "10px",
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
  },

  badge: {
    color: "white",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
  },
};

export default App;