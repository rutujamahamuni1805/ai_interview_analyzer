import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const registerUser = async () => {
    try {
      await axios.post("http://localhost:8080/auth/register", {
        email,
        password,
      });

      alert("Registration successful");

      // go to login page
      navigate("/login");

    } catch (err) {
      alert("Registration failed");
    }
  };

 return (
  <div className="page-center">

    <div>

      <h1 className="main-title">
        AI Interview Analyzer
      </h1>

      <div className="auth-box">

        <h2>Register</h2>

        <input
          type="text"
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

        <button onClick={registerUser}>
          Register
        </button>

        <p onClick={() => navigate("/login")}>
          Already have an account? Login
        </p>

      </div>

    </div>

  </div>
);
}

export default Register;