import { Link } from "react-router";
import Sky from "../components/Sky";
import TimeTabs from "../components/TimeTabs";
import PostCard, { PostSkeletons } from "../components/PostCard";
import Newsletter from "../components/Newsletter";
import Reveal from "../components/Reveal";
import { ArrowIcon, HeartIcon, LeafIcon, ShieldIcon, TimeIcon } from "../components/Icons";
import { useFetchPosts } from "../hooks/useFetchPosts";
import { CATEGORIES, TIMES, TIME_KEYS, inSlot, sameCat, useTime } from "../theme/timeContext";
import { imgUrl, minutes } from "../utils/format";

const pillars = [
  [LeafIcon, "Plain words", "No jargon walls. If a ten-year-old can't follow the sentence, we rewrite it."],
  [ShieldIcon, "Honest about evidence", "We say when research is strong, when it's thin and when it's just a hunch."],
  [HeartIcon, "Kind by default", "Health is hard enough. No shame, no miracle cures, no fear-mongering."],
];

export default function Home() {
  const { time } = useTime();
  const { data: posts = [], isLoading, error } = useFetchPosts();

  const slotPosts = posts.filter((p) => inSlot(p, time));
  const shown = slotPosts.length ? slotPosts : posts;
  const [lead, ...rest] = shown;
  const heroPosts = (slotPosts.length >= 3 ? slotPosts : posts).slice(0, 3);
  const avg = posts.length ? Math.round(posts.reduce((s, p) => s + minutes(p.readTime), 0) / posts.length) : 0;

  return (
    <>
      {/* HERO */}
      <Sky className="min-h-[820px]">
        <div className="wrap pb-20 pt-36 text-center md:pt-44">
          <h1 className="fs-hero mx-auto max-w-[13ch] font-extrabold">Health for every hour of the day.</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg opacity-95 md:text-xl">
            Short, honest reads for your morning, your midday slump and your evening wind-down. Pick a time and the whole site follows the sun.
          </p>
          <TimeTabs className="mt-9 !p-1.5" />

          <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-3" key={time}>
            {heroPosts.length === 0 && !isLoading && (
              <Link to="/blogs" className="btn btn-glass md:col-span-3 mx-auto">Browse all articles <ArrowIcon className="h-5 w-5" /></Link>
            )}
            {heroPosts.map((p, i) => (
              <Link
                key={p.id} to={`/post/${p.id}`} aria-label={`Read: ${p.title}`}
                className={`lift group text-left ${["tilt-1", "tilt-2", "tilt-3"][i]} ${i > 0 ? "hidden md:block" : ""}`}
              >
                <div className="card overflow-hidden rounded-3xl p-2.5 shadow-2xl shadow-black/20 !text-fg">
                  <img src={imgUrl(p.image, 600)} alt="" width="600" height="450" className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_25%]" />
                  <div className="px-2 pb-2 pt-3">
                    <span className="text-xs font-bold text-accent">{p.category}</span>
                    <p className="line-clamp-2 font-display text-lg font-bold leading-tight">{p.title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Sky>

      {/* TOPIC MARQUEE */}
      <div className="overflow-hidden border-b border-line py-5" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {[...CATEGORIES, ...CATEGORIES].map((c, i) => (
                <span key={`${k}${i}`} className="flex items-center gap-6 pr-6 font-display text-4xl font-bold md:text-5xl">
                  {c}<span className="text-accent">✺</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* READS FOR THIS TIME OF DAY */}
      <section className="wrap mt-24" aria-labelledby="reads">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="chip">{TIMES[time].range}</p>
            <h2 id="reads" className="fs-sec mt-3 font-bold">{TIMES[time].title}</h2>
            <p className="mt-2 text-muted">{TIMES[time].blurb} Switch the sky above and these change.</p>
          </div>
          <Link to="/blogs" className="inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-4 hover:text-accent">
            All articles <ArrowIcon className="h-5 w-5" />
          </Link>
        </Reveal>

        {isLoading && <PostSkeletons />}
        {error && <p role="alert" className="card p-5">We couldn't load articles right now. Please check your Contentful settings and refresh.</p>}
        {!isLoading && !error && !lead && <p className="card p-5 text-muted">No articles published yet. Check back soon.</p>}
        {lead && (
          <Reveal key={time}>
            <PostCard {...lead} variant="feature" />
            {rest.length > 0 && (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.slice(0, 3).map((p) => <PostCard key={p.id} {...p} />)}
              </div>
            )}
          </Reveal>
        )}
      </section>

      {/* FOLLOW THE SUN */}
      <section className="wrap mt-28" aria-labelledby="sun">
        <Reveal><h2 id="sun" className="fs-sec font-bold">Follow the sun</h2></Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TIME_KEYS.map((k, i) => {
            const n = posts.filter((p) => inSlot(p, k)).length;
            const bg = ["linear-gradient(160deg,#ffe3b3,#ff9d6c)", "linear-gradient(160deg,#e6f4ff,#4aa3f0)", "linear-gradient(160deg,#5d4a9c,#14122e)"][i];
            return (
              <Reveal key={k} delay={i * 90}>
                <Link
                  to={`/blogs?time=${k}`}
                  className="lift group flex min-h-[290px] flex-col justify-between rounded-[2rem] p-7"
                  style={{ background: bg, color: i === 2 ? "#fff4e6" : i === 1 ? "#0a2440" : "#2a1226" }}
                >
                  <div className="flex items-center justify-between"><TimeIcon name={k} className="h-9 w-9" /><span className="text-sm font-bold">{TIMES[k].range}</span></div>
                  <div>
                    <h3 className="font-display text-5xl font-extrabold">{TIMES[k].label}</h3>
                    <p className="mt-2 font-medium">{TIMES[k].blurb}</p>
                    <p className="mt-4 inline-flex items-center gap-2 font-bold">{n} {n === 1 ? "article" : "articles"} <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" /></p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* WHY LUMINA */}
      <section className="wrap mt-28" aria-labelledby="why">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 id="why" className="fs-sec font-bold">Health writing you can actually use.</h2>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[[posts.length, "articles"], [CATEGORIES.length, "topics"], [avg || "–", "min avg. read"]].map(([v, l]) => (
                <div key={l} className="card p-4"><dt className="text-sm text-muted">{l}</dt><dd className="font-display text-4xl font-extrabold">{v}</dd></div>
              ))}
            </dl>
          </Reveal>
          <div className="grid gap-4">
            {pillars.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 90}>
                <div className="card flex gap-5 p-6">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sun text-[#241a2b]"><Icon className="h-7 w-7" /></span>
                  <div><h3 className="font-display text-2xl font-bold">{t}</h3><p className="mt-1 text-muted">{d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section className="wrap mt-28" aria-labelledby="topics">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="topics" className="fs-sec font-bold">Pick a topic</h2>
          <Link to="/topics" className="inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-4 hover:text-accent">Explore topics <ArrowIcon className="h-5 w-5" /></Link>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {CATEGORIES.map((c) => {
            const n = posts.filter((p) => sameCat(p.category, c)).length;
            return (
              <Link key={c} to={`/blogs?topic=${encodeURIComponent(c)}`} className="card inline-flex items-center gap-3 !rounded-full px-6 py-3.5 font-display text-xl font-bold transition-colors hover:bg-sun hover:!text-[#241a2b]">
                {c}<span className="rounded-full bg-line px-2.5 py-0.5 text-sm font-semibold">{n}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
