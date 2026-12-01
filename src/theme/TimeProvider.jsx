import { useEffect, useMemo, useState } from "react";
import { TimeContext, TIMES, timeFromHour } from "./timeContext";

const KEY = "lumina-time";

export default function TimeProvider({ children }) {
  const [time, setTime] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (TIMES[saved]) return saved;
    } catch { /* storage unavailable */ }
    return timeFromHour(new Date().getHours());
  });

  useEffect(() => {
    document.body.dataset.time = time;
    try { localStorage.setItem(KEY, time); } catch { /* ignore */ }
  }, [time]);

  const value = useMemo(() => ({ time, setTime }), [time]);
  return <TimeContext value={value}>{children}</TimeContext>;
}
