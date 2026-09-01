import React from "react";
import heroImg from "../assets/herosection.png";
export default function HeroSection() {
  return (
    <section className="w-full">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Left Content - Text */}
          <div className="flex-1 space-y-4 md:space-y-6">
            {/* Badge */}
            <div className="inline-block bg-gray-100 px-4 py-1 rounded-full text-sm font-medium">
              FEATURED
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-3xlxl lg:text-4xl font-bold leading-tight">
              Modern Mindfulness: <br /> Finding Calm in a Hyperconnected World
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-lg">
              The Future of Holistic Care Exploring new paradigms in integrated
              wellness and evidence-based clinical...
            </p>
            {/* author information */}
            <div>hello sir</div>
          </div>

          {/* Right Side - Image Only */}
          <div className="flex-1 w-full">
            <div className="w-full h-64 md:h-80 lg:h-96 bg-gray-200 rounded-2xl overflow-hidden">
              <img
                src={heroImg}
                alt="Mental Health"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
