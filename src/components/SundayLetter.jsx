import { useState } from "react";

export default function SundayLetter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="container-wide newsletter-card">
        <div className="newsletter-copy">
          <span className="newsletter-kicker">The Sunday Letter</span>
          <h2>A quieter note for a healthier week.</h2>
          <p>One useful idea, one good read and one small habit to try — delivered once a week.</p>
        </div>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input id="newsletter-email" type="email" inputMode="email" autoComplete="email" placeholder="Your email address" value={email} onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }} required />
          <button className="button button-light" type="submit">{status === "success" ? "You're in ✓" : "Subscribe"}</button>
          <small>{status === "success" ? "Thanks — check your inbox for the next issue." : "No spam. Just one thoughtful note each Sunday."}</small>
        </form>
      </div>
    </section>
  );
}
