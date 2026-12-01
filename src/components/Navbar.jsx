import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import TimeTabs from "./TimeTabs";
import { CloseIcon, MenuIcon } from "./Icons";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/blogs", label: "Articles" },
  { to: "/topics", label: "Topics" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Brand({ className = "" }) {
  return (
    <Link to="/" aria-label="Lumina Health home" className={`inline-flex items-center gap-2.5 font-display text-[1.65rem] font-bold tracking-tight ${className}`}>
      <span className="h-[22px] w-[22px] rounded-full bg-sun shadow-[0_0_0_5px_#ffffff55,0_0_22px_var(--sun)]" aria-hidden="true" />
      Lumina
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  const tone = solid || open ? "bg-bg/85 text-fg backdrop-blur-xl border-b border-line" : "text-[var(--on-sky)]";
  const linkCls = ({ isActive }) =>
    `rounded-full px-3.5 py-2 text-[.95rem] font-semibold transition-colors ${isActive ? "bg-current/10 underline decoration-2 underline-offset-8" : "hover:bg-current/10"}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${tone}`} key={pathname + "h"}>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Brand />
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => <NavLink key={l.to} {...l} className={linkCls}>{l.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <TimeTabs iconsOnly className="!p-0.5" />
          <Link to="/contact#subscribe" className="btn btn-solid hidden !min-h-11 sm:inline-flex">Subscribe</Link>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-current/30 lg:hidden"
            aria-expanded={open} aria-controls="mnav" aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mnav" aria-label="Mobile" className="wrap flex h-[calc(100dvh-72px)] flex-col gap-1 overflow-auto pb-10 pt-4 lg:hidden">
          {links.map((l) => (
            <NavLink key={l.to} {...l} onClick={() => setOpen(false)} className="border-b border-line py-4 font-display text-4xl font-bold">
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact#subscribe" onClick={() => setOpen(false)} className="btn btn-solid mt-6">Subscribe</Link>
        </nav>
      )}
    </header>
  );
}
