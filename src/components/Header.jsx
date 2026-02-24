import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo / Title */}
          <div className="text-2xl font-bold text-indigo-600">
            MyApp
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6 font-medium text-gray-700">
            <a href="/" className="hover:text-indigo-600">Home</a>
            <a href="/products" className="hover:text-indigo-600">Products</a>
            <a href="/about" className="hover:text-indigo-600">About</a>
            <a href="/contact" className="hover:text-indigo-600">Contact</a>
          </nav>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow">
          <div className="px-6 py-4 space-y-3 font-medium text-gray-700">
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      )}
    </header>
  );
}