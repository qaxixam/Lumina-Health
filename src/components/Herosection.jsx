import React from "react";
import heroImg from "../assets/herosection.png";
import Qazizaid from "../assets/qazizaid.jpeg";

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-br from-green-50 via-white to-emerald-50/30">
      {/* Hero Section */}
      <div className="max-w-7xl px-4  sm:px-6 lg:px-20 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-12">
          {/* Left Content - Text */}
          <div className="flex-1 space-y-4 md:space-y-2">
            {/* Small heading */}
            <p className="text-emerald-600 font-medium text-sm tracking-wider uppercase">
              Health coach.
            </p>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl leading-tight text-gray-900">
              Health is <span className="text-emerald-600">wealth</span>
            </h1>
            <h1 className="text-4xl sm:text-5xl md:text-6xl leading-tight text-gray-900">
              keep it <span className="text-emerald-600">Healthy</span>
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-base md:text-lg max-w-lg">
              Almost before we knew it, we had left the ground
            </p>

            {/* CTA Button */}
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3 rounded-full transition duration-300 shadow-lg hover:shadow-xl">
              Take a Service
            </button>
          </div>

          {/* Right Side - Image - hidden on small screens */}
          <div className="hidden md:block ">
            <div className="h-64 md:h-96 relative">
              <img
                src={Qazizaid}
                alt="Health and Wellness"
                className="w-full h-full border rounded-4xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}