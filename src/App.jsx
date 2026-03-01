import { Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FarmerDashboard from "./pages/FarmerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import PostCrop from "./pages/PostCrop";
import ProductDetails from "./pages/ProductDetails";
import OrderRequest from "./pages/OrderRequest";
import Admin from "./pages/Admin";

function App() {
  return (
    <>
      
      <Navbar />

     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
        <Route path="/seller-dashboard" element={<SellerDashboard />} />
        <Route path="/post-crop" element={<PostCrop />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/order-request" element={<OrderRequest />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </>
  );
}

export default App;