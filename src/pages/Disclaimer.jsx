import { Link } from "react-router";
import PageHero from "../components/PageHero";

const sections = [
  ["Not medical advice", "Everything on Lumina Health is for general information and education. It isn't a diagnosis, treatment plan or substitute for advice from a qualified health professional who knows you."],
  ["When to get help", "If you have symptoms, are pregnant, take medication or have a medical condition, talk to your doctor before changing diet, exercise or supplements. In an emergency, call your local emergency number immediately."],
  ["How we write", "Articles are written by named authors and reviewed before publishing. We aim to be accurate and to say when evidence is limited, but health knowledge changes, so check the date on anything you rely on."],
  ["Your privacy", "Reading Lumina doesn't require an account. If you subscribe or write to us we use your email only to reply or send the newsletter, and you can ask us to delete it at any time."],
  ["Corrections", "Found a mistake? Please tell us through the contact page and we'll fix it promptly."],
];

export default function Disclaimer() {
  return (
    <>
      <PageHero kicker="Good to know" title="Medical disclaimer & how we work." />
      <section className="mx-auto w-[min(780px,calc(100%-2.5rem))] space-y-10 py-16">
        {sections.map(([t, d]) => (
          <div key={t}>
            <h2 className="font-display text-3xl font-bold">{t}</h2>
            <p className="mt-3 text-lg text-muted">{d}</p>
          </div>
        ))}
        <Link to="/contact" className="btn btn-solid">Contact us</Link>
      </section>
    </>
  );
}
