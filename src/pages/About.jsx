import { Link } from "react-router";

const principles = [
  ["01", "Useful over impressive", "Clear, practical health ideas that make sense outside a clinic or a spreadsheet."],
  ["02", "Human over perfect", "Healthy living is built from repeatable choices, not impossible routines."],
  ["03", "Curious over certain", "We leave room for nuance, evidence and the fact that everyone's context is different."],
];

export default function About() {
  return (
    <section className="about-page">
      <div className="container-wide about-hero">
        <div className="eyebrow"><span /> About Lumina Health</div>
        <h1>Health is a practice,<br /><em>not a performance.</em></h1>
        <p>We make health information feel more human: thoughtful enough to trust, simple enough to use and warm enough to return to.</p>
      </div>
      <div className="container-wide philosophy-grid">
        {principles.map(([number, title, text]) => <article key={number} className="principle"><span>{number}</span><h2>{title}</h2><p>{text}</p></article>)}
      </div>
      <div className="container-wide about-note">
        <div><span className="eyebrow"><span /> Our point of view</span><h2>Small changes compound.</h2></div>
        <p>There is no single perfect way to be healthy. We focus on the habits that fit real lives: getting enough sleep, eating nourishing food, moving your body, caring for your mind and knowing when to ask for professional help.</p>
      </div>
      <div className="container-wide about-cta"><div><span>Keep exploring</span><h2>Find one idea worth trying this week.</h2></div><Link to="/blogs" className="button button-light">Browse articles →</Link></div>
    </section>
  );
}
