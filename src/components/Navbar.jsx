// STEP 1.1 — src/components/Navbar.jsx
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-green-600 text-white px-6 py-4 flex justify-between items-center">
      {/* Project Title */}
      <h1 className="text-xl font-bold">
        <Link to="/">Online Wholesale RythuBazar</Link>
      </h1>

      {/* Menu */}
      <div className="space-x-6 text-sm md:text-base">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/login" className="hover:underline">
          Login
        </Link>
        <Link to="/register" className="hover:underline">
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;