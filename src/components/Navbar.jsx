import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xl font-semibold text-indigo-600">
              TalentConnect
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "text-indigo-600 font-medium" : "text-gray-600"
              }
            >
              Home
            </NavLink>

            {user?.role === "recruiter" && (
              <NavLink
                to="/recruiter"
                className={({ isActive }) =>
                  isActive ? "text-indigo-600 font-medium" : "text-gray-600"
                }
              >
                Recruiter
              </NavLink>
            )}

            {user?.role === "jobseeker" && (
              <NavLink
                to="/jobseeker"
                className={({ isActive }) =>
                  isActive ? "text-indigo-600 font-medium" : "text-gray-600"
                }
              >
                Dashboard
              </NavLink>
            )}

            {!user ? (
              <>
                <NavLink to="/login" className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm">
                  Login
                </NavLink>
                <NavLink to="/register" className="px-3 py-1 rounded-md border border-indigo-600 text-sm">
                  Register
                </NavLink>
              </>
            ) : (
              <>
                <span className="text-sm text-gray-700">{user.name}</span>
                <button onClick={handleLogout} className="px-3 py-1 rounded-md bg-gray-100 text-sm">
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
