import Reveal from "./Reveal.jsx";
import "./SectorCard.css";

export default function SectorCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <Reveal className="sector-card" delay={delay}>
      <Icon width={38} height={38} aria-hidden="true" />
      <h5>{title}</h5>
      {description && <p>{description}</p>}
    </Reveal>
  );
}
