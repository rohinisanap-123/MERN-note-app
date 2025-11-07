


import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <nav style={{ background: "#333", padding: "20px", color: "white" }}>
      <h3 style={{ display: "inline" }}>Notes App</h3>
      <button onClick={logout} style={{ float: "right" }}>Logout</button>
    </nav>
  );
}

export default Navbar;
