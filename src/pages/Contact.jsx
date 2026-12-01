import { useState } from "react";
import PageHero from "../components/PageHero";
import Newsletter from "../components/Newsletter";
import { MailIcon } from "../components/Icons";

const EMAIL = "hello@lumina.health";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `[${f.get("topic")}] from ${f.get("name")}`;
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero kicker="Contact" title="Say hello. We read everything.">
        Questions, topic ideas, corrections or kind words: all welcome.
      </PageHero>

      <section className="wrap grid gap-8 py-16 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="card space-y-5 p-6 md:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="name" className="mb-2 block font-semibold">Your name</label><input id="name" name="name" required autoComplete="name" className="field" /></div>
            <div><label htmlFor="email" className="mb-2 block font-semibold">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="field" /></div>
          </div>
          <div>
            <label htmlFor="topic" className="mb-2 block font-semibold">What's it about?</label>
            <select id="topic" name="topic" className="field">
              <option>Question</option><option>Topic idea</option><option>Correction</option><option>Writing for Lumina</option><option>Something else</option>
            </select>
          </div>
          <div><label htmlFor="message" className="mb-2 block font-semibold">Message</label><textarea id="message" name="message" rows={6} required className="field" /></div>
          <button type="submit" className="btn btn-solid">Send message</button>
          <p role="status" className="min-h-6 text-muted">{sent ? "Your email app should open with the message ready to send." : ""}</p>
        </form>

        <aside className="space-y-5">
          <div className="card p-7">
            <MailIcon className="h-7 w-7 text-accent" />
            <h2 className="mt-3 font-display text-2xl font-bold">Email us directly</h2>
            <a href={`mailto:${EMAIL}`} className="mt-1 block font-semibold underline underline-offset-4">{EMAIL}</a>
            <p className="mt-3 text-muted">We usually reply within two working days.</p>
          </div>
          <div className="card p-7">
            <h2 className="font-display text-2xl font-bold">Need medical help?</h2>
            <p className="mt-2 text-muted">We can't give personal medical advice. In an emergency, call your local emergency number right away.</p>
          </div>
        </aside>
      </section>

      <Newsletter id="subscribe" />
    </>
  );
}
