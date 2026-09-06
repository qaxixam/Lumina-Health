import React from "react";
import { Link } from "react-router";
import { getCardText } from "../utils/richText";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80";

function normalizeImageUrl(url) {
  // No image
  if (!url) return FALLBACK_IMAGE;

  // If image is not a string, don't call startsWith()
  if (typeof url !== "string") {
    return FALLBACK_IMAGE;
  }

  // Protocol-relative URL
  if (url.startsWith("//")) {
    return `https:${url}`;
  }

  return url;
}

export default function Card({
  id,
  category = "DESIGN",
  title = "A room with a point of view",
  description = "What we learn from spaces that know exactly what they are for.",
  authorName = "Theo Morgan",
  date = "August 28, 2026",
  readTime = "4 min read",
  image,
  authorAvatar,
}) {
  // --------------------------------
  // Description logic from old card
  // --------------------------------
  const getPlainDescription = () => {
    if (!description) return "";

    if (typeof description === "string") {
      return description;
    }

    if (typeof description === "object") {
      try {
        return getCardText(description, 125);
      } catch (error) {
        console.error("Error converting rich text:", error);
        return "";
      }
    }

    return String(description);
  };

  const plainDescription = getPlainDescription();

  // --------------------------------
  // Image logic
  // --------------------------------
  const resolvedImage = normalizeImageUrl(image);

  // --------------------------------
  // Avatar logic
  // --------------------------------
  const resolvedAvatar =
    typeof authorAvatar === "string" && authorAvatar.trim()
      ? authorAvatar
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
          authorName || "Theo Morgan",
        )}&background=214f3e&color=fff`;

  return (
    <article className="post-card">
      <Link
        to={`/post/${id}`}
        className="post-card-link"
        aria-label={`Read ${title}`}
      >
        {/* ================================
            IMAGE / MEDIA
        ================================= */}
        <div className="post-card-media">
          <img
            src={resolvedImage}
            alt={title}
            loading="lazy"
            onError={(e) => {
              // Prevent infinite image-error loop
              if (e.currentTarget.src !== FALLBACK_IMAGE) {
                e.currentTarget.src = FALLBACK_IMAGE;
              }
            }}
          />

          {/* Category */}
          <span className="post-card-category">{category || "DESIGN"}</span>

          {/* Arrow */}
          <span className="post-card-arrow" aria-hidden="true">
            ↗
          </span>
        </div>

        {/* ================================
            CARD BODY
        ================================= */}
        <div className="post-card-body">
          {/* Title */}
          <h3>{title}</h3>

          {/* Description */}
          <p>{plainDescription}</p>

          {/* ================================
              AUTHOR / META
          ================================= */}
          <div className="post-card-meta">
            <img
              src={resolvedAvatar}
              alt={authorName || "Author"}
              loading="lazy"
              onError={(e) => {
                const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  authorName || "Theo Morgan",
                )}&background=214f3e&color=fff`;

                if (e.currentTarget.src !== fallbackAvatar) {
                  e.currentTarget.src = fallbackAvatar;
                }
              }}
            />

            <div>
              <strong>{authorName || "Theo Morgan"}</strong>

              <span>
                {date || "August 28, 2026"}

                <i />

                {readTime + " min read"}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
