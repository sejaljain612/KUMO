import React, { useState } from "react";
import { FaSearch, FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ["Home", "Shop", "Blog", "Pages", "Docs"];

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="flex items-center justify-between px-4 py-4 md:px-20">
        {/* Left side: Toggle + Logo + NavLinks */}
        <div className="flex items-center space-x-6">
          {/* Toggle for mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="block md:hidden text-gray-700"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex items-center space-x-2 text-2xl font-bold">
            <img src="data:image/png;base64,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" alt="Logo" className="h-8" />
            
          </div>

          {/* Nav links (visible on md and up) */}
          <nav className="hidden md:flex space-x-6 text-md">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to="#"
                className={`${
                  link === "Home" ? "text-red-600" : "text-gray-700"
                } hover:text-red-600 transition`}
              >
                {link}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right side icons */}
        <div className="flex items-center space-x-4 text-gray-700">
          <FaSearch className="cursor-pointer" />
          <FaUser className="cursor-pointer" />
          <div className="relative">
            <FaHeart className="cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-[10px] bg-black text-white w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </div>
          <div className="relative">
            <FaShoppingCart className="cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-[10px] bg-red-600 text-white w-4 h-4 rounded-full flex items-center justify-center">
              1
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to="#"
                className={`${
                  link === "Home" ? "text-red-600" : "text-gray-700"
                } hover:text-red-600 transition`}
              >
                {link}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
