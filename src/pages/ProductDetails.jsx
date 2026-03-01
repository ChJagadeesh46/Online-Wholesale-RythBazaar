// STEP 4.2.1 — src/pages/ProductDetails.jsx
import React from "react";
import { Link } from "react-router-dom";

const ProductDetails = () => {
  // Dummy product (later backend nundi vastundi)
  const product = {
    name: "Rice",
    farmer: "Ramesh",
    quantity: "500 Kg",
    price: "₹25 / Kg",
    location: "Andhra Pradesh",
    description: "High quality paddy rice directly from farmer.",
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-xl">
        
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          Crop Details
        </h2>

        <div className="space-y-2 text-gray-700">
          <p><strong>Crop Name:</strong> {product.name}</p>
          <p><strong>Farmer Name:</strong> {product.farmer}</p>
          <p><strong>Quantity Available:</strong> {product.quantity}</p>
          <p><strong>Price:</strong> {product.price}</p>
          <p><strong>Location:</strong> {product.location}</p>
          <p>
            <strong>Description:</strong> {product.description}
          </p>
        </div>

        <div className="mt-6 flex gap-4">
          <Link to="/seller-dashboard">
            <button className="px-4 py-2 border border-green-600 text-green-700 rounded hover:bg-green-50">
              Back
            </button>
          </Link>

          <Link to="/order-request">
            <button className="px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Send Order Request
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;