import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
function LoginPage() {
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8000/api/token/",
        credentials,
      );

      login(response.data.access, response.data.refresh, remember);

      navigate("/admin");
    } catch (error) {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <h2 style={styles.title}>🌍 NearBy</h2>

          <p style={styles.subtitle}>Secure Location Intelligence Access</p>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              required
              style={styles.input}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
              style={styles.input}
            />

            {/* Remember Me */}
            <div style={styles.rememberWrapper}>
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />
              <span style={{ marginLeft: "8px" }}>Remember Me</span>
            </div>

            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Authenticating..." : "Login 🚀"}
            </button>

            {error && <p style={styles.error}>{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  overlay: {
    height: "100%",
    width: "100%",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(15px)",
    padding: "40px",
    borderRadius: "20px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    color: "white",
  },
  title: {
    marginBottom: "5px",
  },
  subtitle: {
    fontSize: "14px",
    marginBottom: "15px",
    opacity: 0.8,
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#00bcd4",
    color: "white",
    fontWeight: "bold",
    transition: "0.3s",
  },
  error: {
    marginTop: "10px",
    color: "#ff6b6b",
  },
  rememberWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: "15px",
    fontSize: "14px",
  },
  gpsWrapper: {
    position: "relative",
    width: "20px",
    height: "20px",
    margin: "10px auto",
  },
  gpsDot: {
    width: "10px",
    height: "10px",
    background: "#00e5ff",
    borderRadius: "50%",
    position: "absolute",
    top: "5px",
    left: "5px",
    zIndex: 2,
  },
  gpsPulse: {
    width: "20px",
    height: "20px",
    background: "rgba(0,229,255,0.4)",
    borderRadius: "50%",
    position: "absolute",
    animation: "pulse 1.5s infinite",
  },
};

export default LoginPage;
