import { Link } from "react-router";
import heroImg from "../assets/Health.jfif";

const topics = ["Mental health", "Nutrition", "Fitness", "Sleep"];

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container-wide hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span /> Health, wellness & everyday living
          </div>
          <h1>
            Feel better.
            <br />
            <span>Live brighter.</span>
          </h1>
          <p className="hero-lead">
            Practical, thoughtful ideas for building healthier habits — without
            turning everyday life into a checklist.
          </p>
          <div className="hero-actions">
            <Link to="/blogs" className="button button-primary">
              Read the latest <span>→</span>
            </Link>
            <Link to="/about" className="text-link">
              Why Lumina <span>↗</span>
            </Link>
          </div>
          <div className="hero-topics" aria-label="Topics">
            <span>Explore:</span>
            {topics.map((topic) => (
              <Link key={topic} to="/blogs">
                {topic}
              </Link>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card">
            <img src={heroImg} alt="Calm, light-filled wellness space" />
            <div className="hero-image-overlay" />
            <div className="hero-caption">
              <span className="caption-kicker">THE LUMINA GUIDE</span>
              <strong>Small rituals, real change.</strong>
            </div>
          </div>
          <div className="floating-card floating-card-top">
            <span className="mini-icon">✦</span>
            <div>
              <strong>1,200+</strong>
              <small>readers every month</small>
            </div>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="pulse-dot" />
            <div>
              <strong>New this week</strong>
              <small>5 fresh health reads</small>
            </div>
          </div>
          <div className="hero-orbit" aria-hidden="true" />
        </div>
      </div>

      <div className="container-wide trust-row">
        <div>
          <strong>01</strong>
          <span>Evidence-led</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Human-first</span>
        </div>
        <div>
          <strong>03</strong>
          <span>Simple enough to use</span>
        </div>
        <p>Better information should make healthy living feel easier.</p>
      </div>
    </section>
  );
}
