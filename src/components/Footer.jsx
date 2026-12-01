import { Link } from "react-router";
import Sky from "./Sky";
import { Brand } from "./Navbar";
import { CATEGORIES } from "../theme/timeContext";

export default function Footer() {
  return (
    <footer className="mt-28">
      <Sky>
        <div className="wrap grid gap-10 pb-6 pt-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-lg opacity-90">Honest health writing for every hour of the day.</p>
          </div>
          <nav aria-label="Footer: explore" className="flex flex-col gap-2 font-medium">
            <span className="mb-1 font-display text-xl font-bold">Explore</span>
            <Link to="/blogs" className="hover:underline">All articles</Link>
            <Link to="/topics" className="hover:underline">Topics</Link>
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
          </nav>
          <nav aria-label="Footer: topics" className="flex flex-col gap-2 font-medium">
            <span className="mb-1 font-display text-xl font-bold">Topics</span>
            {CATEGORIES.map((c) => <Link key={c} to={`/blogs?topic=${encodeURIComponent(c)}`} className="hover:underline">{c}</Link>)}
          </nav>
          <nav aria-label="Footer: legal" className="flex flex-col gap-2 font-medium">
            <span className="mb-1 font-display text-xl font-bold">Good to know</span>
            <Link to="/disclaimer" className="hover:underline">Medical disclaimer</Link>
            <a href="mailto:hello@lumina.health" className="hover:underline">hello@lumina.health</a>
          </nav>
        </div>
        <p aria-hidden="true" className="select-none overflow-hidden whitespace-nowrap text-center font-display font-extrabold leading-[.8] tracking-tighter text-white/25" style={{ fontSize: "clamp(5rem, 23vw, 20rem)" }}>
          Lumina
        </p>
        <div className="border-t border-current/20">
          <div className="wrap flex flex-wrap justify-between gap-2 py-5 text-sm opacity-90">
            <span>© {new Date().getFullYear()} Lumina Health</span>
            <span>For information only. Not a substitute for medical advice.</span>
          </div>
        </div>
      </Sky>
    </footer>
  );
}
