import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import Sky from "../components/Sky";
import PostCard from "../components/PostCard";
import Newsletter from "../components/Newsletter";
import { ArrowIcon, ClockIcon, LinkIcon } from "../components/Icons";
import { useFetchPosts } from "../hooks/useFetchPosts";
import { renderRichText, renderOptions } from "../utils/richText";
import { avatarUrl, imgUrl, minutes, shortDate } from "../utils/format";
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

function Share({ title, vertical = false }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const enc = encodeURIComponent;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };
  const b = "btn btn-line !min-h-10 !px-4 text-sm";
  return (
    <div className={`flex gap-2 ${vertical ? "flex-col items-stretch" : "flex-wrap items-center"}`}>
      <button onClick={copy} className={b}><LinkIcon className="h-4 w-4" />{copied ? "Link copied" : "Copy link"}</button>
      <a className={b} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}>WhatsApp</a>
      <a className={b} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`}>Share on X</a>
    </div>
  );
}

/** "In this article": built from the article's own headings, highlights the section you're reading. */
function Toc({ items, article }) {
  const [active, setActive] = useState(0);
  const count = items.length;

  useEffect(() => {
    const root = article.current;
    if (!root || !count) return;
    const heads = [...root.querySelectorAll("h3")];
    heads.forEach((h, i) => { h.id = `section-${i}`; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(heads.indexOf(e.target)); });
    }, { rootMargin: "-90px 0px -65% 0px" });
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [count, article]);

  if (!items.length) return null;
  return (
    <nav aria-label="In this article">
      <p className="mb-3 font-display text-lg font-bold">In this article</p>
      <ol className="space-y-1 border-l-2 border-line">
        {items.map((t, i) => (
          <li key={i}>
            <a
              href={`#section-${i}`}
              onClick={(e) => { e.preventDefault(); document.getElementById(`section-${i}`)?.scrollIntoView({ behavior: "smooth" }); }}
              className={`-ml-0.5 block border-l-2 py-1.5 pl-4 text-[.95rem] leading-snug transition-colors ${active === i ? "border-accent font-semibold text-fg" : "border-transparent text-muted hover:text-fg"}`}
            >
              {t}
            </a>
          </li>
        ))}
      </ol>
    </nav>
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

const headingText = (n) => (n.content || []).map((c) => c.value ?? headingText(c)).join("");

export default function Post() {
  const { id } = useParams();
  const { data: posts = [], isLoading, error } = useFetchPosts();
  const post = posts.find((p) => String(p.id) === String(id));
  const article = useRef(null);

  // In Contentful the whole article lives in `blogDescription` (rich text).
  const body = post?.description;
  const isRich = body && typeof body === "object";
  const toc = isRich ? (body.content || []).filter((n) => n.nodeType === "heading-3").map(headingText) : [];

  if (isLoading) return <div className="wrap pb-10 pt-44 text-muted" role="status">Loading article…</div>;
  if (error) return <State title="We couldn't load this article." text={error.message} cta="Back to articles" />;
  if (!post) return <State title="Article not found." text="The link may be outdated, or the article has moved." cta="Browse articles" />;

  const related = posts.filter((p) => p.id !== post.id && sameCat(p.category, post.category)).slice(0, 3);
  const more = related.length ? related : posts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <article>
      <Progress />
      <Sky compact>
        <div className="wrap grid items-center gap-10 pb-16 pt-32 md:pb-24 md:pt-40 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <Link to="/blogs" className="inline-flex items-center gap-2 font-semibold opacity-90 hover:underline">← All articles</Link>
            <p className="mt-6"><span className="chip !bg-white/70">{post.category}</span></p>
            <h1 className="fs-post mt-4 font-extrabold">{post.title}</h1>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-medium">
              <span className="inline-flex items-center gap-3">
                <img src={avatarUrl(post.authorName, post.authorAvatar)} alt="" className="h-11 w-11 rounded-full border-2 border-white/70 object-cover" />
                {post.authorName}
              </span>
              {post.date && <span>{shortDate(post.date)}</span>}
              <span className="inline-flex items-center gap-1.5"><ClockIcon className="h-4 w-4" />{minutes(post.readTime)} min read</span>
            </div>
          </div>

          {post.image && (
            <div className="mx-auto w-full max-w-[420px] rotate-2 rounded-[2rem] bg-white/70 p-3 shadow-2xl shadow-black/25 backdrop-blur lg:max-w-none">
              <img
                src={imgUrl(post.image, 900)} alt={post.title} width="736" height="900"
                className="max-h-[560px] w-full rounded-3xl object-cover object-top"
              />
            </div>
          )}
        </div>
      </Sky>

      <div className="wrap mt-14 grid gap-12 lg:grid-cols-[230px_minmax(0,720px)] lg:justify-center lg:gap-20">
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-8">
            <Toc items={toc} article={article} />
            <div>
              <p className="mb-3 font-display text-lg font-bold">Share</p>
              <Share title={post.title} vertical />
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-8 border-b border-line pb-6 lg:hidden"><Share title={post.title} /></div>

          <div ref={article} className="prose-day">
            {isRich ? renderRichText(body, renderOptions) : body ? <p>{body}</p> : (
              <p className="card p-6 text-base text-muted">This article hasn't been written in Contentful yet.</p>
            )}
          </div>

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
