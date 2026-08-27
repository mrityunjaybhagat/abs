import Reveal from "./Reveal.jsx";
import "./StatStrip.css";

export default function StatStrip({ stats }) {
  return (
    <div className="stat-strip">
      {stats.map((s, i) => (
        <Reveal as="div" className="stat-strip__item" delay={i * 80} key={s.label}>
          <span className="stat-strip__value">{s.value}</span>
          <span className="stat-strip__label">{s.label}</span>
        </Reveal>
      ))}
    </div>
  );
}
