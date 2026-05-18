import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function RoleSelect() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!role) return alert("Select role");

    localStorage.setItem("role", role);
    navigate("/interview");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Select Role</h1>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select</option>
        <option value="JAVA_DEVELOPER">Java Developer</option>
        <option value="PYTHON_DEVELOPER">Python Developer</option>
        <option value="FRONTEND_DEVELOPER">Frontend Developer</option>
        <option value="BACKEND_DEVELOPER">Backend Developer</option>
        <option value="FULL_STACK_DEVELOPER">Full Stack Developer</option>
        <option value="DATA_ANALYST">Data Analyst</option>
        <option value="DATA_SCIENTIST">Data Scientist</option>
        <option value="DEVOPS_ENGINEER">DevOps Engineer</option>
        <option value="QA_ENGINEER">QA Engineer</option>
        <option value="ANDROID_DEVELOPER">Android Developer</option>
      </select>

      <br /><br />

      <button onClick={handleContinue}>Continue</button>
    </div>
  );
}

export default RoleSelect;