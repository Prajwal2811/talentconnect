import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  // Pre-filled values
  const [name, setName] = useState("Prajwal Ingole");
  const [email, setEmail] = useState("prajwalingole280@gmail.com");
  const [password, setPassword] = useState("12345678");
  const [role, setRole] = useState("jobseeker");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered as ${role}! Please login.`);
    navigate("/login");
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-sm">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full mt-1 p-2 border rounded"
          />
        </div>
        <div>
          <label className="text-sm">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full mt-1 p-2 border rounded"
          />
        </div>
        <div>
          <label className="text-sm">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full mt-1 p-2 border rounded"
          />
        </div>
        <div>
          <label className="text-sm">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full mt-1 p-2 border rounded"
          >
            <option value="jobseeker">Jobseeker</option>
            <option value="recruiter">Recruiter</option>
          </select>
        </div>
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
