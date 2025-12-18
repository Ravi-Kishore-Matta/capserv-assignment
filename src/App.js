import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { usersData, loansData } from "./data/mockData";

// ✅ Protected Route
const ProtectedRoute = ({ children }) => {
  return localStorage.getItem("currentUser")
    ? children
    : <Navigate to="/login" replace />;
};

function App() {

  // ✅ FORCE LOCALSTORAGE INITIALIZATION
  useEffect(() => {
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify(usersData));
    }

    if (!localStorage.getItem("loans")) {
      localStorage.setItem("loans", JSON.stringify(loansData));
    }
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* ✅ Dashboard with Navbar */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Dashboard />
                </>
              </ProtectedRoute>
            }
          />
        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
