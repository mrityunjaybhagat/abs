import Reveal from "./Reveal.jsx";
import "./TeamChart.css";

const HEADS = [
  { title: "Head – AMC", note: "Annual Maintenance Contracts" },
  { title: "Head – O&M", note: "Operations & Maintenance" },
  { title: "Head – Revamp", note: "Retrofit & upgrade works" },
  { title: "Head – FM Services", note: "Facility Management" },
  { title: "Purchase", note: "Procurement" },
];

export default function TeamChart() {
  return (
    <div className="team-chart" role="img" aria-label="Organisation chart: Managing Director at the top, reporting in CFO and VP, who oversee Head AMC, Head O&M, Head Revamp, Head FM Services and Purchase.">
      <Reveal className="team-chart__tier team-chart__tier--top">
        <div className="team-node team-node--lead">
          <span className="team-node__role">Managing Director</span>
        </div>
      </Reveal>

      <div className="team-chart__connector" aria-hidden="true">
        <span className="team-chart__stem" />
      </div>

      <Reveal className="team-chart__tier team-chart__tier--mid" delay={100}>
        <div className="team-node">
          <span className="team-node__role">CFO</span>
        </div>
        <div className="team-node">
          <span className="team-node__role">VP</span>
        </div>
      </Reveal>

      <div className="team-chart__connector team-chart__connector--wide" aria-hidden="true">
        <span className="team-chart__stem" />
      </div>

      <Reveal className="team-chart__tier team-chart__tier--heads" delay={200}>
        {HEADS.map((h) => (
          <div className="team-node team-node--head" key={h.title}>
            <span className="team-node__role">{h.title}</span>
            <span className="team-node__note">{h.note}</span>
          </div>
        ))}
      </Reveal>

      <Reveal as="p" className="team-chart__footnote" delay={300}>
        Each department is led by its Head, supported by a team of engineers, with contractual site staff engaged per project.
      </Reveal>
    </div>
  );
}
