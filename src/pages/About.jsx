import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import StatStrip from "../components/StatStrip.jsx";
import SchematicDivider from "../components/SchematicDivider.jsx";
import CtaBand from "../components/CtaBand.jsx";
import { IconPin } from "../components/icons/ServiceIcons.jsx";
import "./About.css";

const BRANCHES = [
  { city: "Kolkata", note: "Headquarters — West Bengal" },
  { city: "Bhubaneswar", note: "Odisha" },
  { city: "Ranchi", note: "Bihar & Jharkhand" },
  { city: "Guwahati", note: "North-Eastern states" },
];

export default function About() {
  return (
    <>
      <section className="section about-hero">
        <div className="container">
          <SectionHeading
            eyebrow="About Ampere Building Services"
            title="An MEP engineering and O&M contractor built for East India's growing infrastructure"
            lede="Ampere Building Services Private Limited is an MEP engineering company handling projects and the operation & maintenance of MEP utilities, with its presence established across East India."
          />
          <Reveal className="about-lede-block">
            <p>
              Our major offerings span HVAC (Heating, Ventilation and Air Conditioning), Plumbing
              &amp; Fire Fighting, and Electrical Augmentation — delivered as a single, accountable
              engineering contract rather than a set of disconnected vendors. Looking ahead, ABS
              also plans to extend into RMPU (Roof Mounted Package Unit) escorting services and
              RMPU maintenance for Indian Railway AC coaches at an all-India level.
            </p>
          </Reveal>
          <StatStrip
            stats={[
              { value: "MEP", label: "Engineering, projects & O&M" },
              { value: "04", label: "Branch offices across East India" },
              { value: "HQ", label: "Kolkata, West Bengal" },
            ]}
          />
        </div>
      </section>

      <SchematicDivider />

      <section className="section section--alt">
        <div className="container about-operation">
          <SectionHeading
            eyebrow="Area of operation"
            title="Headquartered in Kolkata, operating across East India"
            lede="Branch offices manage regional operations, with a longer-term aim of extending service into neighbouring markets through the Kolkata office."
          />
          <div className="about-branches grid">
            {BRANCHES.map((b, i) => (
              <Reveal className="about-branch-card" delay={i * 80} key={b.city}>
                <IconPin width={26} height={26} aria-hidden="true" />
                <h5>{b.city}</h5>
                <p>{b.note}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="about-expansion" delay={320}>
            <p>
              Future expansion is planned into Nepal, Bhutan and Bangladesh, to be managed by the
              Kolkata branch office.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section about-vm">
        <div className="container about-vm__grid">
          <Reveal className="about-vm__card">
            <span className="eyebrow">Vision</span>
            <h3>Delight our customers through relentless delivery of world-class service.</h3>
          </Reveal>
          <Reveal className="about-vm__card" delay={120}>
            <span className="eyebrow">Mission</span>
            <h3>Driven by growth — building a business defined by the strength of its engineering.</h3>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with ABS"
        title="Bring your MEP requirement to a single accountable contractor."
        lede="From new installation to ongoing operation and maintenance — tell us what your facility needs."
      />
    </>
  );
}
