import { Link } from "react-router";
import PageHero from "../components/PageHero";
import Newsletter from "../components/Newsletter";
import Reveal from "../components/Reveal";
import { ArrowIcon, HeartIcon, LeafIcon, ShieldIcon } from "../components/Icons";

const values = [
  [LeafIcon, "Useful over impressive", "If an idea can't survive a busy Tuesday, it doesn't belong in a health article."],
  [ShieldIcon, "Honest about evidence", "We separate what research shows from what people hope, and we say which is which."],
  [HeartIcon, "Kind, never preachy", "No guilt, no perfect routines. Small, repeatable changes beat heroic ones."],
];

const faqs = [
  ["Is Lumina medical advice?", "No. We explain health topics in plain language, but we can't know your situation. For symptoms, medicines or diagnoses, talk to a qualified professional."],
  ["Who writes the articles?", "A small team of writers and clinicians. Every article shows its author and is reviewed before it's published."],
  ["Why the time-of-day theme?", "Health happens across a whole day. Mornings, middays and evenings need different habits, so we organise the site that way and let it follow the sun."],
  ["Is it free?", "Yes. Reading, searching and the Sunday newsletter are free, with no paywall and no ads."],
  ["How can I suggest a topic?", "Use the contact page. We read everything and the best questions become articles."],
];

export default function About() {
  return (
    <>
      <PageHero kicker="About Lumina" title="Health is a practice, not a performance.">
        We make health information feel more human: thoughtful enough to trust, simple enough to use and warm enough to come back to.
      </PageHero>

      <section className="wrap grid gap-12 py-20 lg:grid-cols-2">
        <Reveal>
          <h2 className="fs-sec font-bold">Why we started.</h2>
        </Reveal>
        <Reveal delay={100} className="space-y-5 text-lg text-muted">
          <p>Most health content is either too clinical to follow or too cheerful to trust. We wanted something in between: the voice of a friend who happens to read the research.</p>
          <p>So every article is short, specific and honest about what's known. We cover the mind, food, movement, rest and medicine, and we arrange it around your day because that's when you actually need it.</p>
        </Reveal>
      </section>

      <section className="wrap" aria-labelledby="values">
        <h2 id="values" className="sr-only">Our values</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {values.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 90}>
              <div className="card h-full p-7">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sun text-[#241a2b]"><Icon className="h-7 w-7" /></span>
                <h3 className="mt-5 font-display text-3xl font-bold">{t}</h3>
                <p className="mt-3 text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap mt-28 grid gap-10 lg:grid-cols-[1fr_1.5fr]" aria-labelledby="faq">
        <Reveal><h2 id="faq" className="fs-sec font-bold">Questions, answered.</h2></Reveal>
        <div className="space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="card group p-6 open:shadow-lg">
              <summary className="flex list-none items-center justify-between gap-4 font-display text-xl font-bold [&::-webkit-details-marker]:hidden">
                {q}<span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap mt-28">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2.5rem] bg-fg p-8 text-bg md:p-14">
          <h2 className="fs-sec max-w-xl font-bold">Find one idea worth trying this week.</h2>
          <Link to="/blogs" className="btn bg-sun text-[#241a2b] hover:brightness-95">Browse articles <ArrowIcon className="h-5 w-5" /></Link>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
