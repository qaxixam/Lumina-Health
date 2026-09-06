import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-wide footer-main">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true">✦</span>
            <span><strong>Lumina</strong> <em>Health</em></span>
          </Link>
          <p>A modern health journal for people who want to feel better — and live a little brighter.</p>
        </div>
        <div className="footer-links">
          <div><span>Explore</span><Link to="/blogs">Articles</Link><Link to="/about">About</Link></div>
          <div><span>Topics</span><Link to="/blogs">Mental health</Link><Link to="/blogs">Nutrition</Link><Link to="/blogs">Fitness</Link></div>
          <div><span>Connect</span><a href="mailto:hello@lumina.health">Email us</a><Link to="/blogs">Newsletter</Link></div>
        </div>
      </div>
      <div className="container-wide footer-bottom"><span>© {new Date().getFullYear()} Lumina Health</span><span>Made for healthier days.</span></div>
    </footer>
  );
}
