import { Link, useParams } from "react-router";
import { renderRichText, renderOptions, getCardText } from "../utils/richText";
import { useFetchPosts } from "../hooks/useFetchPosts";

function formatReadTime(readTime) {
  if (!readTime) return "4 min read";
  return String(readTime).includes("min")
    ? String(readTime)
    : `${readTime} min read`;
}

export default function Post() {
  const dateString = "2026-09-01T00:00+05:00";

  const { id } = useParams();
  const { data: posts = [], isLoading, error } = useFetchPosts();
  const post = posts.find((item) => String(item.id) === String(id));
  console.log("Post data:", post); // Debugging log

  if (isLoading)
    return (
      <div className="page-state">
        <span className="loader" /> Loading article…
      </div>
    );
  if (error)
    return (
      <div className="page-state">
        <strong>We couldn't load this article.</strong>
        <p>{error.message}</p>
        <Link to="/blogs" className="button button-dark">
          Back to articles
        </Link>
      </div>
    );
  if (!post)
    return (
      <div className="page-state">
        <strong>Article not found.</strong>
        <p>The link may be outdated or the article has moved.</p>
        <Link to="/blogs" className="button button-dark">
          Browse articles
        </Link>
      </div>
    );

  const description =
    typeof post.description === "object"
      ? renderRichText(post.description)
      : post.description;
  const heroImage = post.image?.startsWith("//")
    ? `https:${post.image}`
    : post.image;

  return (
    <article className="article-page">
      <div className="container-reading">
        <Link to="/blogs" className="back-link">
          ← Back to all articles
        </Link>
        <div className="article-intro">
          <div className="eyebrow">
            <span /> {post.category}
          </div>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>{post.authorName}</span>
            <i />
            <span>{post.date}</span>
            <i />
            <span>{formatReadTime(post.readTime)}</span>
          </div>
        </div>
        {heroImage && (
          <img
            className="article-hero-image"
            src={heroImage}
            alt={post.title}
          />
        )}
        <div className="article-content">
          {post.description && (
            <div className="article-deck">{description}</div>
          )}
          {post.content ? (
            <div className="rich-content">
              {renderRichText(post.content, renderOptions)}
            </div>
          ) : (
            <p className="article-fallback">
              This article is ready to be filled with its full story in
              Contentful.
            </p>
          )}
        </div>
        <div className="article-end">
          <Link to="/blogs" className="button button-dark">
            Discover more reads →
          </Link>
          <span>{getCardText(post.description, 90)}</span>
        </div>
      </div>
    </article>
  );
}
