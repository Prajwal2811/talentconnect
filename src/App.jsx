import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import JobseekerDashboard from "./pages/Jobseeker/Dashboard";
import RecruiterDashboard from "./pages/Recruiter/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/jobseeker" element={
              <PrivateRoute roles={["jobseeker"]}>
                <JobseekerDashboard />
              </PrivateRoute>
            } />

            <Route path="/recruiter" element={
              <PrivateRoute roles={["recruiter"]}>
                <RecruiterDashboard />
              </PrivateRoute>
            } />
          </Routes>
        </main>
        <footer className="py-4 text-center text-sm text-gray-500">© {new Date().getFullYear()} TalentConnect — Frontend Demo</footer>
      </div>
    </AuthProvider>
  );
};

export default App;
