// STEP 6.A.1 — src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "farmer") {
      navigate("/farmer-dashboard");
    } else if (role === "seller") {
      navigate("/seller-dashboard");
    } else if (role === "admin") {
      navigate("/admin");
    } else {
      alert("Please select a role");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        
        <h2 className="text-2xl font-bold text-center text-green-700 mb-1">
          Online Wholesale RythuBazar
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Login to your account
        </p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg"
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg"
          />

          {/* 🔴 Role Select */}
          <select
            className="border p-3 rounded-lg"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="">Select Role</option>
            <option value="farmer">Farmer</option>
            <option value="seller">Seller</option>
            <option value="admin">Admin</option>
          </select>

          <button className="bg-green-600 text-white py-3 rounded-lg font-semibold">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="text-green-600 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;