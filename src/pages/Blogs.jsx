import { useMemo, useState } from "react";
import { Link } from "react-router";
import Card from "../components/Card";
import { useFetchPosts } from "../hooks/useFetchPosts";
import { getCardText } from "../utils/richText";

const categories = ["All", "Mental Health", "Nutrition", "Fitness", "Wellness", "Medical"];

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { data: posts = [], isLoading, error } = useFetchPosts();

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const description = typeof post.description === "object" ? getCardText(post.description) : String(post.description || "");
      const haystack = [post.title, post.author, post.category, description].join(" ").toLowerCase();
      const matchesCategory = activeCategory === "All" || post.category?.trim().toLowerCase() === activeCategory.toLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });
  }, [posts, activeCategory, searchQuery]);

  return (
    <section className="library-page">
      <div className="container-wide">
        <div className="library-hero">
          <div>
            <div className="eyebrow"><span /> The Lumina library</div>
            <h1>Health information,<br /><em>without the noise.</em></h1>
            <p>Browse practical, beautifully edited reads across mental health, nutrition, movement and wellbeing.</p>
          </div>
          <div className="library-mark" aria-hidden="true"><span>+</span><small>CURATED<br />FOR YOU</small></div>
        </div>

        <div className="library-toolbar">
          <div className="search-box">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search articles, authors, topics…" aria-label="Search articles" />
            {searchQuery && <button onClick={() => setSearchQuery("")} aria-label="Clear search">×</button>}
          </div>
          <div className="category-pills" role="tablist" aria-label="Filter articles by category">
            {categories.map((category) => <button key={category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? "active" : ""}>{category}</button>)}
          </div>
        </div>

        <div className="results-line"><span>{filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}</span><span>{searchQuery ? `Results for “${searchQuery}”` : activeCategory === "All" ? "Latest first" : activeCategory}</span></div>

        {isLoading && <div className="empty-state">Loading articles…</div>}
        {error && <div className="empty-state"><strong>We couldn't load the live library.</strong><p>Check your Contentful environment variables, then refresh the page.</p></div>}
        {!isLoading && !error && filteredPosts.length === 0 && <div className="empty-state"><strong>No matching articles yet.</strong><p>Try a broader search or switch categories.</p><Link to="/blogs" className="button button-dark" onClick={(e) => { e.preventDefault(); setSearchQuery(""); setActiveCategory("All"); }}>Reset filters</Link></div>}
        {!isLoading && !error && filteredPosts.length > 0 && <div className="posts-grid library-grid">{filteredPosts.map((post) => <Card key={post.id} {...post} />)}</div>}
      </div>
    </section>
  );
}
