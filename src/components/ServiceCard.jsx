import Reveal from "./Reveal.jsx";
import "./ServiceCard.css";

export default function ServiceCard({ id, icon: Icon, tag, title, description, points, delay = 0, reverse = false }) {
  return (
    <Reveal id={id} className={`service-card ${reverse ? "service-card--reverse" : ""}`} delay={delay}>
      <div className="service-card__media" aria-hidden="true">
        <Icon width={56} height={56} />
      </div>
      <div className="service-card__body">
        {tag && <span className="eyebrow">{tag}</span>}
        <h3>{title}</h3>
        <p>{description}</p>
        {points && (
          <ul className="service-card__points">
            {points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}
