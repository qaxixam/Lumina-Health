import { TIME_KEYS, TIMES, useTime } from "../theme/timeContext";
import { TimeIcon } from "./Icons";

/** The sky switcher. `iconsOnly` is the compact version used in the navbar. */
export default function TimeTabs({ iconsOnly = false, className = "" }) {
  const { time, setTime } = useTime();
  return (
    <div role="group" aria-label="Time of day" className={`inline-flex gap-1 rounded-full border border-white/50 bg-white/40 p-1 backdrop-blur-md ${className}`}>
      {TIME_KEYS.map((k) => (
        <button
          key={k}
          onClick={() => setTime(k)}
          aria-pressed={time === k}
          aria-label={TIMES[k].label}
          title={TIMES[k].label}
          className={`inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-[.95rem] font-semibold transition-colors ${iconsOnly ? "" : "sm:px-5"} ${time === k ? "bg-[#241a2b] text-[#fff7ea]" : "text-[var(--on-sky)] hover:bg-white/40"}`}
        >
          <TimeIcon name={k} className="h-[18px] w-[18px]" />
          {!iconsOnly && <span>{TIMES[k].label}</span>}
        </button>
      ))}
    </div>
  );
}
