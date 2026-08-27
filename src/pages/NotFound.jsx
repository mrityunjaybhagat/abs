import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center" }}>
      <div className="container">
        <span className="eyebrow" style={{ justifyContent: "center" }}>404</span>
        <h1 style={{ fontSize: "2.2rem" }}>Page not found</h1>
        <p style={{ marginTop: "1rem" }}>The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: "2rem" }}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
