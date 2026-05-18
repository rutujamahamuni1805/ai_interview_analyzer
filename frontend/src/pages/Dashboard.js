import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/dashboard.css";

function Dashboard() {
  const email = localStorage.getItem("userEmail");

  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const startInterview = () => {
    if (!role) {
      alert("Please select a role first");
      return;
    }

    // save selected role
    localStorage.setItem("role", role);

    // go to interview
    navigate("/interview");
  };

  return (
    <div className="page-center">

      <div className="dashboard-box">

        <h1>AI Interview Dashboard</h1>

        <p><b>Email:</b> {email}</p>

        {/* ROLE SELECT DROPDOWN */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="role-select"
        >
          <option value="">Select Role</option>
          <option value="JAVA_DEVELOPER">JAVA_DEVELOPER</option>
          <option value="PYTHON_DEVELOPER">PYTHON_DEVELOPER</option>
          <option value="FRONTEND_DEVELOPER">FRONTEND_DEVELOPER</option>
          <option value="BACKEND_DEVELOPER">BACKEND_DEVELOPER</option>
          <option value="FULL_STACK_DEVELOPER">FULL_STACK_DEVELOPER</option>
          <option value="DATA_ANALYST">DATA_ANALYST</option>
          <option value="DATA_SCIENTIST">DATA_SCIENTIST</option>
          <option value="DEVOPS_ENGINEER">DEVOPS_ENGINEER</option>
          <option value="QA_ENGINEER">QA_ENGINEER</option>
          <option value="ANDROID_DEVELOPER">ANDROID_DEVELOPER</option>
        </select>

        {/* START BUTTON */}
        <button className="start-btn" onClick={startInterview}>
          Start Interview
        </button>

      </div>

    </div>
  );
}

export default Dashboard;