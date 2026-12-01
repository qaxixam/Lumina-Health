import Sky from "./Sky";

/** Compact sky banner used at the top of every inner page. */
export default function PageHero({ kicker, title, children, className = "" }) {
  return (
    <Sky compact className={className}>
      <div className="wrap pb-16 pt-32 md:pb-24 md:pt-40">
        {kicker && <p className="chip mb-5 !bg-white/60">{kicker}</p>}
        <h1 className="fs-page max-w-4xl font-extrabold">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg opacity-95 md:text-xl">{children}</div>}
      </div>
    </Sky>
  );
}
