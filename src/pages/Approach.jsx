import SectionHeading from "../components/SectionHeading.jsx";
import PillarCard from "../components/PillarCard.jsx";
import Reveal from "../components/Reveal.jsx";
import SchematicDivider from "../components/SchematicDivider.jsx";
import CtaBand from "../components/CtaBand.jsx";
import "./Approach.css";

const PILLARS = [
  {
    index: "A",
    title: "End-to-End Solution Provider",
    description:
      "The industry must provide focus on applying mechanical and embedded electronics in a calculative manner, rather than just improving system engineering.",
  },
  {
    index: "B",
    title: "Experienced Team",
    description:
      "An organisation must be led by competent and experienced leaders who contribute to the growth of the subordinates and the organisation — true for any industry, especially engineering.",
  },
  {
    index: "C",
    title: "Customer-Centricity",
    description:
      "The focus must be on the right customer for strategic advantage, with full care taken to delight the set of consumers who believe in the firm's products and services.",
  },
];

export default function Approach() {
  return (
    <>
      <section className="section approach-hero">
        <div className="container approach-hero__grid">
          <Reveal className="approach-hero__copy">
            <span className="eyebrow">Vision &amp; Solutions</span>
            <h1>Delight our customers through relentless delivery of world-class service.</h1>
            <p>
              That vision is carried out through three deliberate commitments — how we scope work,
              how we build our team, and who we choose to serve.
            </p>
          </Reveal>
        </div>
      </section>

      <SchematicDivider />

      <section className="section">
        <div className="container">
          <div className="approach-pillars grid">
            {PILLARS.map((p, i) => (
              <PillarCard key={p.index} {...p} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Our commitment"
        title="See what this approach looks like on your project."
        lede="Bring us your facility's requirements and we'll walk you through how we'd scope, staff and deliver it."
      />
    </>
  );
}
