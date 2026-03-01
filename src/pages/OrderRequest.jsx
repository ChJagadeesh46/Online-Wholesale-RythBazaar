// STEP 5.1 — src/pages/OrderRequest.jsx
import React from "react";
import { Link } from "react-router-dom";

const OrderRequest = () => {
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        
        <h2 className="text-2xl font-bold text-center text-green-700 mb-2">
          Send Order Request
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Online Wholesale RythuBazar
        </p>

        <form className="flex flex-col gap-4">
          <input
            type="number"
            placeholder="Required Quantity (Kg)"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <textarea
            rows="3"
            placeholder="Message to Farmer"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          ></textarea>

          <button
            type="submit"
            className="bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Send Request
          </button>
        </form>

        <div className="text-center mt-4">
          <Link
            to="/seller-dashboard"
            className="text-green-600 hover:underline text-sm"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderRequest;