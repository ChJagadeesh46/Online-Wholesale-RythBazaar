import React from "react";

const Admin = () => {
  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-2">
        Admin Panel
      </h1>

      <p className="text-gray-600 mb-6">
        Online Wholesale RythuBazar Management
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-2">Farmers</h2>
          <p className="text-sm text-gray-500">
            Approve farmer accounts
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-2">Sellers</h2>
          <p className="text-sm text-gray-500">
            Approve seller accounts
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-2">Crops</h2>
          <p className="text-sm text-gray-500">
            Approve crop listings
          </p>
        </div>
      </div>
    </div>
  );
};

export default Admin;