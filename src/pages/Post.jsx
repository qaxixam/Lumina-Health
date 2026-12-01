import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Sky from "../components/Sky";
import PostCard from "../components/PostCard";
import Newsletter from "../components/Newsletter";
import { ArrowIcon, ClockIcon, LinkIcon } from "../components/Icons";
import { useFetchPosts } from "../hooks/useFetchPosts";
import { renderRichText, renderOptions } from "../utils/richText";
import { avatarUrl, fixUrl, minutes } from "../utils/format";
import { sameCat } from "../theme/timeContext";

function Progress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setPct(Math.min(100, (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[70] h-1.5 origin-left bg-accent" style={{ transform: `scaleX(${pct / 100})` }} />;
}

function Share({ title }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };
  const enc = encodeURIComponent;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-muted">Share</span>
      <button onClick={copy} className="btn btn-line !min-h-10 !px-4 text-sm"><LinkIcon className="h-4 w-4" />{copied ? "Link copied" : "Copy link"}</button>
      <a className="btn btn-line !min-h-10 !px-4 text-sm" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}>WhatsApp</a>
      <a className="btn btn-line !min-h-10 !px-4 text-sm" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`}>X</a>
    </div>
  );
}

function State({ title, text, cta }) {
  return (
    <div className="wrap pb-10 pt-44">
      <p className="fs-page font-extrabold">{title}</p>
      {text && <p className="mt-3 text-lg text-muted">{text}</p>}
      {cta && <Link to="/blogs" className="btn btn-solid mt-6">{cta}</Link>}
    </div>
  );
}

export default function Post() {
  const { id } = useParams();
  const { data: posts = [], isLoading, error } = useFetchPosts();
  const post = posts.find((p) => String(p.id) === String(id));

  if (isLoading) return <div className="wrap pb-10 pt-44 text-muted" role="status">Loading article…</div>;
  if (error) return <State title="We couldn't load this article." text={error.message} cta="Back to articles" />;
  if (!post) return <State title="Article not found." text="The link may be outdated, or the article has moved." cta="Browse articles" />;

  const deck = typeof post.description === "object" ? renderRichText(post.description) : post.description;
  const related = posts.filter((p) => p.id !== post.id && sameCat(p.category, post.category)).slice(0, 3);
  const more = related.length ? related : posts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <article>
      <Progress />
      <Sky compact>
        <div className="wrap pb-28 pt-32 md:pb-36 md:pt-40">
          <Link to="/blogs" className="inline-flex items-center gap-2 font-semibold opacity-90 hover:underline">← All articles</Link>
          <div className="mt-6 flex flex-wrap gap-2"><span className="chip !bg-white/70">{post.category}</span></div>
          <h1 className="fs-page mt-4 max-w-4xl font-extrabold">{post.title}</h1>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-medium">
            <span className="inline-flex items-center gap-3">
              <img src={avatarUrl(post.authorName, post.authorAvatar)} alt="" className="h-11 w-11 rounded-full border-2 border-white/70 object-cover" />
              {post.authorName}
            </span>
            {post.date && <span>{post.date}</span>}
            <span className="inline-flex items-center gap-1.5"><ClockIcon className="h-4 w-4" />{minutes(post.readTime)} min read</span>
          </div>
        </div>
      </Sky>

      {post.image && (
        <div className="wrap -mt-20 md:-mt-28">
          <img src={fixUrl(post.image)} alt={post.title} className="relative z-10 aspect-[16/8] w-full rounded-[2rem] object-cover shadow-2xl shadow-black/25" />
        </div>
      )}

      <div className="mx-auto mt-12 w-[min(720px,calc(100%-2.5rem))]">
        {post.description && <div className="font-display text-2xl font-medium leading-snug text-muted md:text-[1.7rem]">{deck}</div>}
        <div className="my-8 border-y border-line py-4"><Share title={post.title} /></div>

        {post.content ? (
          <div className="prose-day">{renderRichText(post.content, renderOptions)}</div>
        ) : (
          <p className="card p-6 text-base text-muted">The full story for this article hasn't been added in Contentful yet.</p>
        )}

        <div className="card mt-14 flex items-center gap-5 p-6">
          <img src={avatarUrl(post.authorName, post.authorAvatar)} alt="" className="h-16 w-16 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold text-muted">Written by</p>
            <p className="font-display text-2xl font-bold">{post.authorName}</p>
            <Link to={`/blogs?q=${encodeURIComponent(post.authorName || "")}`} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">More from this author <ArrowIcon className="h-4 w-4" /></Link>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">This article is for information only and isn't medical advice. <Link to="/disclaimer" className="underline">Read our disclaimer</Link>.</p>
      </div>

      {more.length > 0 && (
        <section className="wrap mt-24" aria-labelledby="more">
          <h2 id="more" className="fs-sec font-bold">{related.length ? `More on ${post.category}` : "Keep reading"}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => <PostCard key={p.id} {...p} />)}
          </div>
        </section>
      )}
      <Newsletter />
    </article>
  );
}
