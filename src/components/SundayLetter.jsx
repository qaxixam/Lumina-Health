import React, { useState } from "react";

export default function SundayLetter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribed email:", email);
    setEmail("");
  };

  return (
    <div className="w-full bg-[rgb(121,59,44)] py-16 md:py-20 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
          {/* Left side - Text */}
          <div className="text-center md:text-left flex-shrink-0">
            <p className="text-white/70 text-sm sm:text-base mt-1">
              the Sunday Letter
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold text-white tracking-wide">
              A small dispatch for a more considered <br /> week.
            </h2>
          </div>

          {/* Right side - Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-1 max-w-md"
          >
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-0 py-3 border-0 border-b-2 border-white/30 focus:outline-none focus:border-white text-white placeholder-white/50 bg-transparent min-w-[200px] transition-colors"
            />
            <button
              type="submit"
              className="bg-transparent hover:bg-white/10 text-white font-medium px-4 py-3 transition duration-300 whitespace-nowrap border border-white/50 hover:border-white rounded-full"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
