import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import SchematicDivider from "./SchematicDivider.jsx";
import "./CtaBand.css";

export default function CtaBand({
  eyebrow = "Talk to us",
  title = "Have a facility that needs dependable MEP support?",
  lede = "Tell us about the site, the systems involved, and the outcome you need — our team will get back to you.",
}) {
  return (
    <section className="section cta-band">
      <SchematicDivider tone="dark" />
      <div className="container cta-band__inner">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{lede}</p>
        </Reveal>
        <Reveal className="cta-band__actions" delay={100}>
          <Link to="/contact" className="btn btn-primary">Contact ABS</Link>
          <a href="mailto:mrinalsarkar@amperebs.com" className="btn btn-outline">
            mrinalsarkar@amperebs.com
          </a>
        </Reveal>
      </div>
    </section>
  );
}
