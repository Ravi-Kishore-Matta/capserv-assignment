import { useState, useContext } from "react";
import { getLocalData } from "../utils/storage";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [step, setStep] = useState("LOGIN");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [tempUser, setTempUser] = useState(null);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = getLocalData("users");
    const user = users?.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      toast.error("Invalid email or password");
      return;
    }

    setTempUser(user);
    setStep("OTP");
    toast.success("OTP sent to your registered mobile");
  };

  const verifyOtp = () => {
    if (otp === tempUser.otp) {
      login(tempUser);
      toast.success("Login successful");
      navigate("/dashboard");
    } else {
      toast.error("Invalid OTP");
    }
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
          maxWidth: "380px",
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
          {step === "LOGIN" ? "Login to Your Account" : "OTP Verification"}
        </h2>

        {/* LOGIN FORM */}
        {step === "LOGIN" && (
          <>
            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />

            <button style={primaryBtn} onClick={handleLogin}>
              Login
            </button>

            <button
              style={secondaryBtn}
              onClick={() => navigate("/signup")}
            >
              Create New Account
            </button>
          </>
        )}

        {/* OTP FORM */}
        {step === "OTP" && (
          <>
            <input
              placeholder="Enter OTP"
              onChange={(e) => setOtp(e.target.value)}
              style={inputStyle}
            />

            <button style={primaryBtn} onClick={verifyOtp}>
              Verify OTP
            </button>
          </>
        )}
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

export default Login;
