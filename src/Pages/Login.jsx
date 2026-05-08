import { useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard.jsx";
import { useNavigate } from "react-router-dom";
function Login() {
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        role,
        password,
      });

      if (res.data.success) {
        navigate("/dashboard");
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert("Login failed. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login to stockWise</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} required>
              <option value="">-Select Role-</option>
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
            </select>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
export default Login;
