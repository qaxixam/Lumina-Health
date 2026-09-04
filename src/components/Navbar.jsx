import React, { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-[rgb(250,246,238)] text-[rgb(36,23,17)] w-full fixed top-0 left-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* logo - left */}
          <div className="font-bold text-2xl md:text-2xl flex-shrink-0">
            <h1>Lumina Health</h1>
          </div>

          {/* navigation links - center */}
          <div className="hidden md:flex items-center space-x-8 justify-center">
            <a href="#" className="hover:text-gray-600 transition">
              Journal
            </a>
            <a href="#" className="hover:text-gray-600 transition">
              Design
            </a>
            <a href="#" className="hover:text-gray-600 transition">
              Culture
            </a>
            <a href="#" className="hover:text-gray-600 transition">
              About
            </a>
          </div>

          {/* hamburger menu button - visible on mobile */}
          <button
            className="md:hidden flex items-center justify-center p-2 rounded-md hover:bg-gray-100 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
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
        className={`md:hidden fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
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
            Journal
          </a>
          <a href="#" className="hover:text-gray-600 transition">
            Design
          </a>
          <a href="#" className="hover:text-gray-600 transition">
            Culture
          </a>
          <a href="#" className="hover:text-gray-600 transition">
            About
          </a>
        </div>
      </div>
    </nav>
  );
}
