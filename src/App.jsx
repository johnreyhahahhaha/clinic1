// src/App.jsx
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import About from "./frontend/about";        // About / Landing Page
import Login from "./frontend/login";        // Login Page
import Dashboard from "./frontend/Dashboard"; // Admin Dashboard
import StaffDashboard from "./frontend/StaffDashboard"; // Staff Dashboard
import DoctorDashboard from "./frontend/DoctorDashboard"; // Doctor Dashboard
import NurseDashboard from "./frontend/NurseDashboard"; // Nurse Dashboard

function App() {
  // auth state
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );

  // kapag login success
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true");
  };

  // kapag logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuthenticated");
  };

  return (
    <Router>
      <Routes>
        {/* Default route → About page muna */}
        <Route path="/" element={<About />} />

        {/* Login route */}
        <Route
          path="/login"
          element={<Login onLoginSuccess={handleLoginSuccess} />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Dashboard onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Staff Dashboard */}
        <Route
          path="/staff-dashboard"
          element={
            isAuthenticated ? (
              <StaffDashboard onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
         <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
           <Route path="/nurse-dashboard" element={<NurseDashboard />} />


        {/* Catch-all → redirect sa About */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
