import { Link } from "react-router";
import { FALLBACK_IMAGE, avatarUrl, imgUrl, minutes, plainText, shortDate } from "../utils/format";
import { ClockIcon } from "./Icons";

function Cover({ image, category, readTime, className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-[26px] bg-sun/40 ${className}`}>
      <img
        src={imgUrl(image, 800)} alt="" loading="lazy" width="800" height="600"
        onError={(e) => { if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE; }}
        className="h-full w-full object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-105"
      />
      {category && <span className="chip absolute bottom-3 left-3">{category}</span>}
      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
        <ClockIcon className="h-3.5 w-3.5" />{minutes(readTime)} min
      </span>
    </div>
  );
}

function Byline({ authorName, authorAvatar, date }) {
  return (
    <div className="mt-4 flex items-center gap-2.5 text-sm text-muted">
      <img src={avatarUrl(authorName, authorAvatar)} alt="" className="h-7 w-7 rounded-full object-cover" loading="lazy" />
      <span className="font-semibold text-fg">{authorName}</span>
      {date && <span aria-hidden="true">·</span>}
      {date && <span>{shortDate(date)}</span>}
    </div>
  );
}

/** variant: "default" | "feature" (large, two columns) | "row" (small, horizontal) */
export default function PostCard({ variant = "default", ...post }) {
  const { id, title, description } = post;
  const to = `/post/${id}`;

  if (variant === "row") {
    return (
      <Link to={to} className="group flex items-center gap-4" aria-label={`Read: ${title}`}>
        <img src={imgUrl(post.image, 240)} alt="" width="120" height="120" loading="lazy" className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top" />
        <div>
          <span className="text-xs font-semibold text-accent">{post.category}</span>
          <h3 className="font-display text-lg font-bold leading-tight group-hover:underline">{title}</h3>
          <p className="mt-1 text-sm text-muted">{minutes(post.readTime)} min read</p>
        </div>
      </Link>
    );
  }

  if (variant === "feature") {
    return (
      <Link to={to} aria-label={`Read: ${title}`} className="group card grid items-center gap-8 p-4 md:grid-cols-[1.25fr_1fr] md:gap-12 md:p-5">
        <Cover {...post} className="aspect-[4/3]" />
        <div className="md:pr-8">
          <span className="chip">Featured · {post.category}</span>
          <h3 className="mt-4 font-display text-3xl font-bold md:text-[2.8rem] md:leading-[1.02]">{title}</h3>
          <p className="mt-4 line-clamp-4 text-lg text-muted">{plainText(description, 260)}</p>
          <Byline {...post} />
          <span className="btn btn-solid mt-6">Read article</span>
        </div>
      </Link>
    );
  }

  return (
    <Link to={to} aria-label={`Read: ${title}`} className="group card block p-3 transition-shadow hover:shadow-[0_26px_50px_-30px_#000b]">
      <Cover {...post} className="aspect-[4/3]" />
      <div className="px-3 pb-3 pt-4">
        <h3 className="font-display text-2xl font-bold leading-tight group-hover:underline decoration-2 underline-offset-4">{title}</h3>
        <p className="mt-2 line-clamp-2 text-muted">{plainText(description, 140)}</p>
        <Byline {...post} />
      </div>
    </Link>
  );
}

export function PostSkeletons({ n = 3 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading articles">
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="card animate-pulse p-3">
          <div className="aspect-[3/2] rounded-[26px] bg-line" />
          <div className="space-y-3 p-3 pt-5"><div className="h-6 w-4/5 rounded bg-line" /><div className="h-4 w-full rounded bg-line" /><div className="h-4 w-2/3 rounded bg-line" /></div>
        </div>
      ))}
    </div>
  );
}
