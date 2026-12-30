import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="not-found">
      <Link className="brand" to="/"><span className="brand-mark">f</span><span>flowboard</span></Link>
      <span className="not-found-number">404</span>
      <h1>Well, this is a little off track.</h1>
      <p>We can’t find the page you’re looking for. It may have moved or the link may be incorrect.</p>
      <Link className="button button-primary" to="/">Back to overview <span>→</span></Link>
    </main>
  );
}
