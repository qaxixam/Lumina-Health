import React, { useState } from "react";
import Card from "../components/Card";
import SundayLetter from "../components/SundayLetter";
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "Design",
    "Culture",
    "Field Notes",
    "Health",
    "Wellness",
  ];

  // Sample blog posts data
  const posts = [
    {
      id: 1,
      category: "DESIGN",
      title: "A room with a point of view",
      description:
        "What we learn from spaces that know exactly what they are for.",
      author: "Theo Morgan",
      date: "August 28, 2026",
      readTime: "4 min read",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=60",
    },
    {
      id: 2,
      category: "CULTURE",
      title: "The new local",
      description: "Small rituals, familiar neighborhoods.",
      author: "Anya Okaf",
      date: "August 25, 2026",
      readTime: "3 min read",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=60",
    },
    {
      id: 3,
      category: "FIELD NOTES",
      title: "Walking the edge of the map",
      description: "Exploring the boundaries of what we know.",
      author: "James Carter",
      date: "August 22, 2026",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=60",
    },
    {
      id: 4,
      category: "HEALTH",
      title: "Modern Mindfulness: Finding Calm",
      description: "The Future of Holistic Care exploring new paradigms.",
      author: "Dr. Elena Rossi",
      date: "August 20, 2026",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=60",
    },
    {
      id: 5,
      category: "WELLNESS",
      title: "The Science of Sleep",
      description: "Understanding the biology of rest and recovery.",
      author: "Dr. Sarah Chen",
      date: "August 18, 2026",
      readTime: "7 min read",
      image:
        "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&q=60",
    },
    {
      id: 6,
      category: "DESIGN",
      title: "Designing for Wellbeing",
      description: "How spaces affect our mental and physical health.",
      author: "Marcus Rivera",
      date: "August 15, 2026",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=60",
    },
  ];

  // Filter posts based on category and search
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" ||
      post.category === activeCategory.toUpperCase();
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Page Header */}
      <section className="w-full bg-[rgb(121,59,44)] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-white/60 font-semibold text-sm tracking-wider uppercase">
            Our Blog
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-2 mb-4">
            Latest Stories
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto">
            Insights, ideas, and inspiration from our community
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="w-full py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-700 placeholder-gray-400 bg-white"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition duration-300 ${
                  activeCategory === category
                    ? "bg-[rgb(121,59,44)] text-white"
                    : "bg-white text-gray-800 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <p className="text-gray-500 text-sm mb-6">
            Showing {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "post" : "posts"}
          </p>

          {/* Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  category={post.category}
                  title={post.title}
                  description={post.description}
                  author={post.author}
                  date={post.date}
                  readTime={post.readTime}
                  image={post.image}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No posts found</p>
              <p className="text-gray-400 text-sm mt-2">
                Try adjusting your search or filter
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Sunday Letter Section */}
      <SundayLetter />
    </>
  );
}
