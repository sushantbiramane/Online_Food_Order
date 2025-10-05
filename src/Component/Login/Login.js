

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import "./Login.css";

const lurl = "http://localhost:5002/users"; // json-server users.json

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      `${lurl}?email=${formData.email}&password=${formData.password}`
    );
    const users = await res.json();

    if (users.length === 0) {
      setMessage("❌ Invalid email or password");
      return;
    }

    sessionStorage.setItem("userInfo", JSON.stringify(users[0]));
    sessionStorage.setItem("loginStatus", "loggedIn");

    navigate("/");
  };

  return (
    <>
      <Header />
      <div className="login-container">
        <div className="login-card">
          <h2 className="login-title">Welcome Back 👋</h2>
          <p className="login-subtitle">Login to continue</p>

          {message && <div className="error-message">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <p className="register-text">
            Don’t have an account? <a href="/register">Register</a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
