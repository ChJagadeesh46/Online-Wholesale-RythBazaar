// src/pages/Home.jsx
const crops = [
  { id: 1, name: "Rice", price: "₹25/kg", location: "Andhra Pradesh" },
  { id: 2, name: "Wheat", price: "₹22/kg", location: "Telangana" },
  { id: 3, name: "Onion", price: "₹18/kg", location: "Karnataka" },
];

function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Crops</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {crops.map((crop) => (
          <div
            key={crop.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg"
          >
            <h2 className="text-xl font-semibold">{crop.name}</h2>
            <p className="text-green-600 font-bold">{crop.price}</p>
            <p className="text-gray-500">{crop.location}</p>

            <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;