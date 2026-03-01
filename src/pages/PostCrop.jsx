// STEP 4.1.1 — src/pages/PostCrop.jsx
import React from "react";

const PostCrop = () => {
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">
        
        <h2 className="text-2xl font-bold text-center text-green-700 mb-1">
          Post New Crop
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Online Wholesale RythuBazar
        </p>

        <form className="grid grid-cols-1 gap-4">
          <input
            type="text"
            placeholder="Crop Name"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="number"
            placeholder="Quantity (in Kg)"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="number"
            placeholder="Price per Kg (₹)"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            placeholder="Location (Village / City)"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <textarea
            rows="3"
            placeholder="Crop Description"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          ></textarea>

          <button
            type="submit"
            className="bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Post Crop
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostCrop;