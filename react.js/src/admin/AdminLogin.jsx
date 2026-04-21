import { useState } from "react";
import { api } from "../api.js";

export default function AdminLogin({ onLogin }) {
  const [creds, setCreds] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!creds.username || !creds.password) {
      setError("Please enter both username and password");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const response = await api.login({
        username: creds.username,
        password: creds.password
      });
      // response is { token, username, message } based on AuthDTO.LoginResponse
      if (response && response.token) {
        localStorage.setItem("token", response.token);
        onLogin();
      } else {
        setError("Login failed. No token received.");
      }
    } catch (err) {
      setError(err.message || "Invalid credentials. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const update = (field) => (e) =>
    setCreds({ ...creds, [field]: e.target.value });

  return (
    <div className="admin-login">
      <div className="login-box">
        <div className="login-logo">
          Horizon<span>Studio</span>
        </div>
        <div className="login-sub">Admin Panel</div>

        <input
          className="login-input"
          placeholder="Username"
          value={creds.username}
          onChange={update("username")}
        />
        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={creds.password}
          onChange={update("password")}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <button className="login-btn" onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login to Admin Panel"}
        </button>

        {error && <div className="login-err">{error}</div>}
      </div>
    </div>
  );
}
