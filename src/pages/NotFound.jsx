import { Link } from "react-router";
import PageHero from "../components/PageHero";

export default function NotFound() {
  return (
    <PageHero kicker="Error 404" title="This page set with the sun.">
      <p>The link may be old, or the page has moved. Let's get you back into the light.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-solid">Back home</Link>
        <Link to="/blogs" className="btn btn-glass">Browse articles</Link>
      </div>
    </PageHero>
  );
}
