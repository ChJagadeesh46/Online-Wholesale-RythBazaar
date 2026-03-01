import React from "react";
import { Link } from "react-router-dom";

const FarmerDashboard = () => {
  const crops = [
    { id: 1, name: "Rice", quantity: "500 Kg", price: "₹25 / Kg" },
    { id: 2, name: "Onion", quantity: "300 Kg", price: "₹18 / Kg" },
  ];

  return (
    <div className="p-6 bg-green-50 min-h-screen">
      <h1 className="text-2xl font-bold text-green-700 mb-2">
        Farmer Dashboard
      </h1>

      <p className="text-gray-600 mb-6">
        Welcome to Online Wholesale RythuBazar
      </p>

      <Link to="/post-crop">
        <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
    + Post New Crop
       </button>
        </Link>
      <div className="bg-white shadow rounded p-4">
        <h2 className="font-semibold mb-3">My Crops</h2>

        <table className="w-full">
          <thead>
            <tr className="bg-green-100">
              <th className="p-2 text-left">Crop</th>
              <th className="p-2 text-left">Quantity</th>
              <th className="p-2 text-left">Price</th>
            </tr>
          </thead>
          <tbody>
            {crops.map((crop) => (
              <tr key={crop.id} className="border-t">
                <td className="p-2">{crop.name}</td>
                <td className="p-2">{crop.quantity}</td>
                <td className="p-2">{crop.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FarmerDashboard;