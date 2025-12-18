import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();          // clear context + localStorage
    navigate("/login"); // redirect to home/login
  };

  return (
    <div
      style={{
        height: "60px",
        background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
        color: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)"
      }}
    >
      {/* Left */}
      <div style={{ fontSize: "16px", fontWeight: "600" }}>
        Welcome, <span style={{ opacity: 0.9 }}>{currentUser?.name}</span>
      </div>

      {/* Right */}
      <button
        onClick={handleLogout}
        style={{
          padding: "8px 16px",
          background: "#ef4444",
          color: "#ffffff",
          border: "none",
          borderRadius: "6px",
          fontSize: "14px",
          fontWeight: "600",
          cursor: "pointer",
          transition: "all 0.3s ease"
        }}
        onMouseOver={(e) =>
          (e.target.style.background = "#dc2626")
        }
        onMouseOut={(e) =>
          (e.target.style.background = "#ef4444")
        }
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
