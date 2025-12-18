import { useState } from "react";
import { getLocalData, setLocalData } from "../utils/storage";
import { usersData } from "../data/mockData";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: ""
  });

  const navigate = useNavigate();

  const handleSubmit = () => {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.phone ||
      !form.city
    ) {
      toast.error("Please fill all fields");
      return;
    }

    const users = getLocalData("users") || usersData;
    const exists = users.find((u) => u.email === form.email);

    if (exists) {
      toast.error("Email already exists");
      return;
    }

    users.push({
      ...form,
      otp: "1234"
    });

    setLocalData("users", users);
    toast.success("Signup successful. Please login.");
    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "#ffffff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#111827"
          }}
        >
          Create Account
        </h2>

        {/* Inputs */}
        <input
          placeholder="Full Name"
          style={inputStyle}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email Address"
          style={inputStyle}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          style={inputStyle}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          placeholder="Phone Number"
          style={inputStyle}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          placeholder="City"
          style={inputStyle}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />

        {/* Buttons */}
        <button style={primaryBtn} onClick={handleSubmit}>
          Signup
        </button>

        <button
          style={secondaryBtn}
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  );
};

/* 🔹 Inline Styles */
const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  marginBottom: "14px",
  fontSize: "14px",
  borderRadius: "6px",
  border: "1px solid #d1d5db",
  outline: "none"
};

const primaryBtn = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(135deg, #2563eb, #1e40af)",
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: "600",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginBottom: "10px"
};

const secondaryBtn = {
  width: "100%",
  padding: "12px",
  background: "#f3f4f6",
  color: "#1f2933",
  fontSize: "14px",
  fontWeight: "600",
  border: "1px solid #d1d5db",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Signup;
