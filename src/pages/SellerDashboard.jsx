// STEP 3.2.1 — src/pages/SellerDashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

const SellerDashboard = () => {
  // Dummy crops data (Farmers posted crops)
  const crops = [
    {
      id: 1,
      name: "Rice",
      farmer: "Ramesh",
      quantity: "500 Kg",
      price: "₹25 / Kg",
      location: "Andhra Pradesh",
    },
    {
      id: 2,
      name: "Onion",
      farmer: "Suresh",
      quantity: "300 Kg",
      price: "₹18 / Kg",
      location: "Telangana",
    },
  ];

  return (
    <div className="p-6 bg-green-50 min-h-screen">
      {/* Header */}
      <h1 className="text-2xl font-bold text-green-700 mb-2">
        Seller Dashboard
      </h1>
      <p className="text-gray-600 mb-6">
        Browse crops on Online Wholesale RythuBazar
      </p>

      {/* Crops List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {crops.map((crop) => (
          <div
            key={crop.id}
            className="bg-white rounded-xl shadow p-5"
          >
            <h2 className="text-xl font-semibold mb-1">{crop.name}</h2>

            <p className="text-sm text-gray-600">
              Farmer: <span className="font-medium">{crop.farmer}</span>
            </p>

            <p className="text-sm text-gray-600">
              Quantity: {crop.quantity}
            </p>

            <p className="text-sm text-gray-600">
              Location: {crop.location}
            </p>

            <p className="text-green-700 font-bold mt-2">
              {crop.price}
            </p>

            <div className="mt-4 flex gap-3">
         <Link to="/product-details">
         <button className="px-4 py-2 border border-green-600 text-green-700 rounded hover:bg-green-50">
          View Details
         </button>
         </Link>

          <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
           Send Order Request
         </button>
         </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerDashboard;