import { Link } from "react-router";
import PageHero from "../components/PageHero";
import Newsletter from "../components/Newsletter";
import Reveal from "../components/Reveal";
import { ArrowIcon } from "../components/Icons";
import { useFetchPosts } from "../hooks/useFetchPosts";
import { CATEGORIES, sameCat } from "../theme/timeContext";

const about = {
  "Mental Health": "For the noisy head: anxiety, focus, burnout and everything in between.",
  Nutrition: "Food that works in a real kitchen, on a real budget.",
  Fitness: "Movement you can keep doing for years, not weeks.",
  Wellness: "Sleep, stress and the small daily routines that add up.",
  Medical: "Plain-language explainers on conditions, tests and care.",
};
const grads = [
  "linear-gradient(160deg,#ffe3b3,#ff9d6c)", "linear-gradient(160deg,#ffd0dc,#e9576b)", "linear-gradient(160deg,#e6f4ff,#4aa3f0)",
  "linear-gradient(160deg,#9b86d9,#3b2d78)", "linear-gradient(160deg,#c9f0d4,#3fae7a)",
];

export default function Topics() {
  const { data: posts = [] } = useFetchPosts();
  return (
    <>
      <PageHero kicker="Topics" title="Find your corner of health.">
        Five topics, written the same way: clearly, kindly and with the evidence in plain view.
      </PageHero>
      <section className="wrap grid gap-6 py-16 md:grid-cols-2">
        {CATEGORIES.map((c, i) => {
          const inCat = posts.filter((p) => sameCat(p.category, c));
          const dark = i === 3;
          return (
            <Reveal key={c} delay={(i % 2) * 90} className={i === 0 ? "md:col-span-2" : ""}>
              <Link
                to={`/blogs?topic=${encodeURIComponent(c)}`}
                className="lift group flex min-h-[300px] flex-col justify-between rounded-[2rem] p-8 md:p-10"
                style={{ background: grads[i], color: dark ? "#fff4e6" : "#241a2b" }}
              >
                <span className="text-sm font-bold">{inCat.length} {inCat.length === 1 ? "article" : "articles"}</span>
                <div>
                  <h2 className="fs-sec font-extrabold">{c}</h2>
                  <p className="mt-3 max-w-md text-lg font-medium">{about[c]}</p>
                  {inCat[0] && <p className="mt-4 line-clamp-1 text-sm font-semibold opacity-80">Latest: {inCat[0].title}</p>}
                  <span className="mt-5 inline-flex items-center gap-2 font-bold">Read {c} <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
      <Newsletter />
    </>
  );
}
