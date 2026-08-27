import Reveal from "./Reveal.jsx";
import "./PillarCard.css";

export default function PillarCard({ index, title, description, delay = 0 }) {
  return (
    <Reveal className="pillar-card" delay={delay}>
      <span className="pillar-card__index">{index}</span>
      <h4>{title}</h4>
      <p>{description}</p>
    </Reveal>
  );
}
