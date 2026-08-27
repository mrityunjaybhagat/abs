import SectionHeading from "../components/SectionHeading.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import Reveal from "../components/Reveal.jsx";
import SchematicDivider from "../components/SchematicDivider.jsx";
import CtaBand from "../components/CtaBand.jsx";
import {
  IconHVAC,
  IconElectrical,
  IconFireFighting,
  IconFacilityMgmt,
  IconDataCentre,
  IconRail,
} from "../components/icons/ServiceIcons.jsx";
import "./Services.css";

const SERVICES = [
  {
    id: "hvac",
    icon: IconHVAC,
    tag: "Heating, ventilation & air conditioning",
    title: "HVAC",
    description:
      "Design, installation and ongoing maintenance of HVAC systems for commercial and industrial facilities — sized and specified to the building's actual load and usage pattern.",
    points: ["System design", "Installation & commissioning", "Preventive maintenance", "Breakdown maintenance"],
  },
  {
    id: "electrical",
    icon: IconElectrical,
    tag: "Electrical contracting & augmentation",
    title: "Electrical",
    description:
      "Electrical works spanning substation design and operation, panel installation, and standby power — built to support facilities that cannot tolerate downtime.",
    points: ["Substation design & O&M", "HT / LT panels", "Transformers", "DG sets"],
    reverse: true,
  },
  {
    id: "fire-plumbing",
    icon: IconFireFighting,
    tag: "Fire fighting & plumbing",
    title: "Fire Fighting & Plumbing",
    description:
      "Life-safety and water systems engineered and maintained to keep occupants protected and building services running — from detection through suppression.",
    points: ["Hydrant systems", "Sprinkler systems", "Fire alarm & detection", "Foam & gas suppression"],
  },
  {
    id: "facility-management",
    icon: IconFacilityMgmt,
    tag: "Operation & maintenance",
    title: "Facility Management",
    description:
      "Ongoing operation and maintenance of MEP utilities across a facility's lifecycle, with departmental teams structured around AMC, O&M, revamp works and procurement.",
    points: ["Annual maintenance contracts", "Day-to-day O&M", "Retrofit & revamp works", "Procurement"],
    reverse: true,
  },
];

const FUTURE = [
  {
    icon: IconRail,
    title: "RMPU Escorting & Maintenance",
    description:
      "Roof Mounted Package Unit escorting services and RMPU maintenance for Indian Railway AC coaches, planned at an all-India level.",
  },
  {
    icon: IconDataCentre,
    title: "Data Centre Solutions",
    description:
      "MEP support extending into data centre environments, where uptime and precision environmental control are non-negotiable.",
  },
];

export default function Services() {
  return (
    <>
      <section className="section services-hero">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="MEP engineering, delivered end to end"
            lede="From first design through years of operation and maintenance, ABS covers the systems that keep a building running — as one accountable contractor, not four separate vendors."
          />
        </div>
      </section>

      <section className="section services-list">
        <div className="container">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} {...s} delay={i * 60} />
          ))}
        </div>
      </section>

      <SchematicDivider />

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Looking ahead"
            title="Planned capability"
            lede="Two areas ABS is building toward, extending the same engineering discipline into new environments."
          />
          <div className="services-future grid">
            {FUTURE.map((f, i) => (
              <Reveal className="services-future__card" delay={i * 100} key={f.title}>
                <f.icon width={44} height={44} aria-hidden="true" />
                <h5>{f.title}</h5>
                <p>{f.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Scope a project"
        title="Tell us which systems your facility needs supported."
        lede="Whether it's a single service line or full facility management, we'll help you scope it."
      />
    </>
  );
}
