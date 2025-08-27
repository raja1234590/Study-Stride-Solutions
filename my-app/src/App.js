import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components
import Navbar from "./components/Navbar";
import AiChatbot from "./AiChatbot";
import Footer from "./components/Footer";

// Main Pages
import About from "./About";
import Contact from "./Contact";
import Counselling from "./Counselling";
import Resources from "./Resources";

// Auth Pages
import Login from "./pages/Authpages/Login";
import Signup from "./pages/Authpages/Signup";
import Logout from "./pages/Authpages/Logout";
import ForgotPassword from "./pages/Authpages/ForgotPassword";
import ResetPassword from "./pages/Authpages/ResetPassword";

// Subpages
import Books from "./pages/Subpages/Books";
import Pdf from "./pages/Subpages/Pdf";
import Pyq from "./pages/Subpages/Pyq";

// ProtectedRoute wrapper
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <Router>
      {/* Navbar stays always at top */}
      <Navbar />

      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/signup" replace />} />

        {/* Public Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/about" element={<About />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route
          path="/counselling"
          element={
            <ProtectedRoute>
              <Counselling />
            </ProtectedRoute>
          }
        />
        <Route
          path="/resources"
          element={
            <ProtectedRoute>
              <Resources />
            </ProtectedRoute>
          }
        />
        <Route
          path="/books"
          element={
            <ProtectedRoute>
              <Books />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pdfs"
          element={
            <ProtectedRoute>
              <Pdf />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pyqs"
          element={
            <ProtectedRoute>
              <Pyq />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <Contact />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/signup" replace />} />
      </Routes>

      {/* ✅ Toasts available globally */}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* ✅ Floating AI Chatbot */}
      <AiChatbot />
      <Footer />
    </Router>
  );
}

export default App;
