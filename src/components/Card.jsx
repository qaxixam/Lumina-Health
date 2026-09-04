import React from "react";

export default function Card({
  category = "DESIGN",
  title = "A room with a point of view",
  description = "What we learn from spaces that know exactly what they are for.",
  author = "Theo Morgan",
  date = "August 28, 2026",
  readTime = "4 min read",
  image = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=60",
  authorAvatar = "https://ui-avatars.com/api/?name=Theo+Morgan&background=1a3c34&color=fff",
}) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300 cursor-pointer group">
      {/* Image */}
      <div className="overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Badge on image - optional overlay style */}
        
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category Badge - inline style */}
        <div className="inline-block bg-emerald-600 border border-emerald-200 rounded-full px-3 py-1 mb-2">
          <span className="inline-block  text-white text-xs font-semibold px-3 py-1 rounded-full tracking-wider uppercase">
            {category}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-xl text-gray-900 mt-2 mb-2 leading-tight line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

        {/* Author Info */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          {/* Author Avatar */}
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
            <img
              src={authorAvatar}
              alt={author}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Author Name & Meta */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {author}
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>{date}</span>
              <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
              <span>{readTime}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
