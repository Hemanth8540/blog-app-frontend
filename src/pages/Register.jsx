import "../styles/Register.css";     // ✅ connect CSS file
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:9091/api/auth/register", {
        username,
        password,
      });

      alert("Registration successful! Please login.");
      navigate("/login");

    } catch (err) {
      console.error("Register error:", err.response?.data);
      alert("Registration failed! Try again.");
    }
  };

  return (
    <div className="register-container">   {/* ✅ container */}
      <h2>Register</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Username"
          className="register-input"        // ✅ styled input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="register-input"        // ❗ same class
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="register-button">   {/* ✅ styled button */}
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
