// STEP 2.4 — src/pages/Register.jsx
import React from "react";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-green-700 mb-1">
          Online Wholesale RythuBazar
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Farmer / Seller Registration
        </p>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 md:col-span-2"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Phone */}
          <input
            type="tel"
            placeholder="Mobile Number"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Confirm Password */}
          <input
            type="password"
            placeholder="Confirm Password"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Role */}
          <select className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">Select Role</option>
            <option value="farmer">Farmer</option>
            <option value="seller">Seller</option>
          </select>

          {/* Location */}
          <input
            type="text"
            placeholder="Village / City"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* State */}
          <input
            type="text"
            placeholder="State"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Submit button */}
          <button
            type="submit"
            className="md:col-span-2 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Register
          </button>
        </form>

        {/* Bottom link */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;