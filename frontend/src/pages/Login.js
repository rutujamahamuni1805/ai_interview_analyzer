import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      const res = await axios.post("http://localhost:8080/auth/login", {
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", res.data);

      localStorage.setItem("userEmail", email);
      localStorage.setItem("role", res.data.role || "UNKNOWN");

      // FORCE NAVIGATION
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  return (
  <div className="page-center">

    <div>

      <h1 className="main-title">
        AI Interview Analyzer
      </h1>

      <div className="auth-box">

        <h2>Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={loginUser}>
          Login
        </button>

        <p onClick={() => navigate("/register")}>
          Create new account
        </p>

      </div>

    </div>

  </div>
);
}

export default Login;