import React, { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white text-black w-full fixed top-0 left-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* logo - left */}
          <div className="font-bold text-2xl md:text-4xl flex-shrink-0">
            <h1>Lumina Health</h1>
          </div>

          {/* navigation links - center */}
          <div className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            <a href="#" className="hover:text-gray-600 transition">
              Home
            </a>
            <a href="#" className="hover:text-gray-600 transition">
              Services
            </a>
            <a href="#" className="hover:text-gray-600 transition">
              About
            </a>
            <a href="#" className="hover:text-gray-600 transition">
              Contact
            </a>
          </div>

          {/* right side - search and menu icons */}
          <div className="flex items-center space-x-4 flex-shrink-0">
            {/* search icon */}
            <button className="hover:opacity-70 transition" aria-label="Search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 md:h-6 md:w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* menu icon - visible on small screens */}
            <button
              className="md:hidden hover:opacity-70 transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* overlay - background blur */}
      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/10 backdrop-blur-sm z-40"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* mobile menu - slide from left */}
      <div
        className={`md:hidden fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col p-6 space-y-4">
          {/* close button */}
          <button
            className="self-end text-2xl hover:opacity-70 transition"
            onClick={() => setIsMenuOpen(false)}
          >
            ✕
          </button>
          <a href="#" className="hover:text-gray-600 transition">
            Home
          </a>
          <a href="#" className="hover:text-gray-600 transition">
            Services
          </a>
          <a href="#" className="hover:text-gray-600 transition">
            About
          </a>
          <a href="#" className="hover:text-gray-600 transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
