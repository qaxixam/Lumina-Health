import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import PageHero from "../components/PageHero";
import PostCard, { PostSkeletons } from "../components/PostCard";
import Newsletter from "../components/Newsletter";
import { SearchIcon, TimeIcon } from "../components/Icons";
import { useFetchPosts } from "../hooks/useFetchPosts";
import { CATEGORIES, TIMES, TIME_KEYS, inSlot, sameCat } from "../theme/timeContext";
import { minutes, plainText } from "../utils/format";

const PAGE = 9;

export default function Blogs() {
  const [params, setParams] = useSearchParams();
  const topic = CATEGORIES.find((c) => sameCat(c, params.get("topic"))) || "";
  const slot = TIME_KEYS.includes(params.get("time")) ? params.get("time") : "";
  const q = params.get("q") || "";
  const quick = params.get("quick") === "1";
  const [visible, setVisible] = useState(PAGE);
  const { data: posts = [], isLoading, error } = useFetchPosts();

  const set = (k, v) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    setParams(next, { replace: true });
    setVisible(PAGE);
  };

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter((p) => {
      if (topic && !sameCat(p.category, topic)) return false;
      if (slot && !inSlot(p, slot)) return false;
      if (quick && minutes(p.readTime) > 6) return false;
      if (!s) return true;
      return [p.title, p.authorName, p.category, plainText(p.description, 400)].join(" ").toLowerCase().includes(s);
    });
  }, [posts, topic, slot, quick, q]);

  const active = topic || slot || q || quick;
  const [first, ...others] = filtered;
  const showFeature = first && !active;
  const list = showFeature ? others : filtered;

  const pill = (on) =>
    `min-h-11 rounded-full border px-4 text-[.95rem] font-semibold transition-colors ${on ? "border-fg bg-fg text-bg" : "border-line hover:border-fg"}`;

  return (
    <>
      <PageHero kicker="All articles" title="Every article, from first light to last.">
        <div className="relative max-w-xl">
          <label htmlFor="q" className="sr-only">Search articles</label>
          <SearchIcon className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#241a2b]" />
          <input
            id="q" type="search" value={q} onChange={(e) => set("q", e.target.value)}
            placeholder="Search by title, author or topic…"
            className="min-h-14 w-full rounded-full border-0 bg-white pl-13 pr-5 text-base text-[#241a2b] shadow-xl outline-none placeholder:text-[#241a2b]/55 focus-visible:ring-4 focus-visible:ring-[#241a2b]/30"
            style={{ paddingLeft: "3.2rem" }}
          />
        </div>
      </PageHero>

      <section className="wrap py-12">
        <div className="card space-y-4 p-5">
          <div role="group" aria-label="Filter by time of day" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-muted">Time</span>
            <button onClick={() => set("time", "")} aria-pressed={!slot} className={pill(!slot)}>Any time</button>
            {TIME_KEYS.map((k) => (
              <button key={k} onClick={() => set("time", k)} aria-pressed={slot === k} className={`${pill(slot === k)} inline-flex items-center gap-2`}>
                <TimeIcon name={k} className="h-4 w-4" />{TIMES[k].label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-muted">Topic</span>
            <button onClick={() => set("topic", "")} aria-pressed={!topic} className={pill(!topic)}>All</button>
            {CATEGORIES.map((c) => <button key={c} onClick={() => set("topic", c)} aria-pressed={topic === c} className={pill(topic === c)}>{c}</button>)}
            <label className="ml-auto inline-flex min-h-11 cursor-pointer items-center gap-2 text-[.95rem] font-semibold">
              <input type="checkbox" checked={quick} onChange={(e) => set("quick", e.target.checked ? "1" : "")} className="h-5 w-5 accent-[var(--accent)]" />
              Quick reads (6 min or less)
            </label>
          </div>
        </div>

        <p className="mt-6 text-muted" role="status">
          {isLoading ? "Loading…" : `${filtered.length} ${filtered.length === 1 ? "article" : "articles"}${active ? " match" : ""}`}
          {active && !isLoading && (
            <button onClick={() => setParams({}, { replace: true })} className="ml-3 font-semibold text-fg underline underline-offset-4">Clear filters</button>
          )}
        </p>

        {isLoading && <div className="mt-6"><PostSkeletons n={6} /></div>}
        {error && <p role="alert" className="card mt-6 p-5">We couldn't load articles. Please check your Contentful settings and refresh.</p>}
        {!isLoading && !error && filtered.length === 0 && (
          <div className="card mt-8 p-10 text-center">
            <p className="font-display text-4xl font-bold">Nothing in this part of the sky.</p>
            <p className="mt-2 text-muted">Try a different topic, time of day or search.</p>
            <button onClick={() => setParams({}, { replace: true })} className="btn btn-solid mt-6">Show everything</button>
          </div>
        )}

        {showFeature && <div className="mt-6"><PostCard {...first} variant="feature" /></div>}
        {list.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.slice(0, visible).map((p) => <PostCard key={p.id} {...p} />)}
          </div>
        )}
        {list.length > visible && (
          <div className="mt-10 text-center">
            <button onClick={() => setVisible((v) => v + PAGE)} className="btn btn-line">Load more ({list.length - visible} left)</button>
          </div>
        )}
      </section>

      <Newsletter />
    </>
  );
}
