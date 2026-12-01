import { useState } from "react";
import Sky from "./Sky";
import { MailIcon } from "./Icons";

export default function Newsletter({ id }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <section id={id} className="wrap mt-28 scroll-mt-28" aria-labelledby="nl">
      <Sky className="rounded-[2.5rem]">
        <div className="grid items-center gap-8 p-8 md:grid-cols-[1.2fr_1fr] md:p-16">
          <div>
            <MailIcon className="h-8 w-8" />
            <h2 id="nl" className="fs-sec mt-4 font-extrabold">A little light, every Sunday.</h2>
            <p className="mt-3 max-w-md text-lg opacity-90">One idea and one small habit to try. Free, always, and you can leave any time.</p>
          </div>
          <form onSubmit={submit} className="flex flex-col gap-3">
            <div className="flex gap-2 rounded-full bg-white p-1.5 shadow-lg">
              <label htmlFor={`${id || "nl"}-email`} className="sr-only">Email address</label>
              <input
                id={`${id || "nl"}-email`} type="email" required autoComplete="email" placeholder="you@example.com"
                value={email} onChange={(e) => { setEmail(e.target.value); setDone(false); }}
                className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-base text-[#241a2b] outline-none placeholder:text-[#241a2b]/50"
              />
              <button type="submit" className="btn bg-[#241a2b] text-[#fff7ea] hover:bg-black">{done ? "Subscribed ✓" : "Subscribe"}</button>
            </div>
            <p role="status" className="min-h-6 pl-2 text-sm font-medium">{done ? "You're in. Look out for the next Sunday note." : "No spam. Unsubscribe in one click."}</p>
          </form>
        </div>
      </Sky>
    </section>
  );
}
