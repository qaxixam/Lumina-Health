/** The sky: gradient + sun + drifting clouds (day) or twinkling stars (evening). Children sit on top. */
export default function Sky({ compact = false, className = "", children }) {
  return (
    <div className={`sky ${className}`} {...(compact ? { "data-compact": "" } : {})}>
      <div className="stars" aria-hidden="true" />
      <div className="sky-sun" aria-hidden="true" />
      <div className="cloud" style={{ top: compact ? "30%" : "22%", width: 130, animationDuration: "70s" }} aria-hidden="true" />
      <div className="cloud" style={{ top: compact ? "62%" : "46%", width: 90, opacity: 0.7, animationDuration: "95s", animationDelay: "-40s" }} aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
