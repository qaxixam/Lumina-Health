import { Link } from "react-router";
import Card from "./Card";
import { useFetchPosts } from "../hooks/useFetchPosts";



export default function LatestPost() {
  const { data, isLoading, error } = useFetchPosts();
  const posts = data?.slice(0, 3) || [];

  return (
    <section className="section latest-section">
      <div className="container-wide">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> Fresh from the desk</div>
            <h2>Ideas worth keeping.</h2>
            <p>Useful reads for a stronger body, a clearer mind and a slower, better way to live.</p>
          </div>
          <Link to="/blogs" className="text-link">View all articles <span>→</span></Link>
        </div>

        {isLoading && <div className="loading-note">Loading the latest stories…</div>}
        {error && <div className="status-note">We couldn’t load the latest stories right now. Please check your Contentful connection.</div>}
        {!isLoading && !error && posts.length === 0 && <div className="empty-state"><strong>No articles published yet.</strong><p>New stories will appear here as soon as they are published.</p></div>}

        {!isLoading && !error && posts.length > 0 && <div className="posts-grid">
          {posts.map((post) => <Card key={post.id} {...post} />)}
        </div>}
      </div>
    </section>
  );
}
