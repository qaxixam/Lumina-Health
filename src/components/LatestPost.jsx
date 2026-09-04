import React from "react";
import Card from "./Card";

export default function LatestPost() {
  return (
    <section className="w-full py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Fresh from the desk / Latest posts / View all */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 md:mb-10 gap-4 sm:gap-0">
          {/* Left side */}
          <div>
            <span className="text-emerald-600 font-semibold text-xs sm:text-sm tracking-wider uppercase">
              Fresh from the desk
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-1">
              Latest posts
            </h2>
          </div>
          
          {/* Right side - View all button */}
          <button className="text-emerald-600 font-medium hover:text-emerald-700 transition flex items-center gap-1 text-sm md:text-base whitespace-nowrap self-start sm:self-end">
            View all
            <svg 
              className="w-4 h-4 md:w-5 md:h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 5l7 7-7 7" 
              />
            </svg>
          </button>
        </div>

        {/* Cards Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </section>
  );
}