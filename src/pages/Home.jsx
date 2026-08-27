import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import HeroSchematic from "../components/HeroSchematic.jsx";
import StatStrip from "../components/StatStrip.jsx";
import SchematicDivider from "../components/SchematicDivider.jsx";
import CtaBand from "../components/CtaBand.jsx";
import { IconArrowRight, IconHVAC, IconElectrical, IconFireFighting, IconFacilityMgmt } from "../components/icons/ServiceIcons.jsx";
import { IconIndustrial, IconHospital, IconAirport, IconPharma, IconMall, IconOffice, IconHotel, IconRailway } from "../components/icons/SectorIcons.jsx";
import "./Home.css";

const SERVICE_PREVIEW = [
  { icon: IconHVAC, title: "HVAC", desc: "Design, installation and maintenance of heating, ventilation and air-conditioning systems." },
  { icon: IconElectrical, title: "Electrical Contracting", desc: "Substations, panels, DG sets and electrical augmentation for commercial and industrial sites." },
  { icon: IconFireFighting, title: "Fire Fighting & Plumbing", desc: "Hydrant, sprinkler, detection and suppression systems alongside plumbing works." },
  { icon: IconFacilityMgmt, title: "Facility Management", desc: "Ongoing operation and maintenance of MEP utilities across the asset lifecycle." },
];

const SECTORS = [
  { icon: IconIndustrial, title: "Industrial" },
  { icon: IconHospital, title: "Hospitals" },
  { icon: IconAirport, title: "Airports" },
  { icon: IconPharma, title: "Pharma" },
  { icon: IconMall, title: "Malls" },
  { icon: IconOffice, title: "Office Complexes" },
  { icon: IconHotel, title: "Hotels" },
  { icon: IconRailway, title: "Indian Railway" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <Reveal className="hero__copy">
            <span className="eyebrow">MEP Engineering · Projects · O&amp;M — East India</span>
            <h1>Building services engineered to keep running.</h1>
            <p className="hero__lede">
              Ampere Building Services designs, installs and maintains the HVAC, electrical, fire
              fighting and plumbing systems that commercial and industrial facilities depend on
              every day — from first fit-out to long-term operation and maintenance.
            </p>
            <div className="hero__actions">
              <Link to="/services" className="btn btn-primary">
                Explore our services <IconArrowRight width={18} height={18} />
              </Link>
              <Link to="/contact" className="btn btn-outline">Get in touch</Link>
            </div>
            <StatStrip
              stats={[
                { value: "HQ", label: "Kolkata, West Bengal" },
                { value: "04", label: "Branch offices across East India" },
                { value: "MEP", label: "Engineering, Projects & O&M" },
              ]}
            />
          </Reveal>
          <Reveal className="hero__visual" delay={150}>
            <HeroSchematic />
          </Reveal>
        </div>
      </section>

      <SchematicDivider />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Four disciplines, one accountable contractor"
            lede="Rather than coordinating separate vendors, clients engage ABS as a single point of accountability across the systems that keep a building operational."
          />
          <div className="home-services grid">
            {SERVICE_PREVIEW.map((s, i) => (
              <Reveal className="home-service-tile" delay={i * 80} key={s.title}>
                <s.icon width={40} height={40} aria-hidden="true" />
                <h5>{s.title}</h5>
                <p>{s.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={320}>
            <Link to="/services" className="home-services__link">
              View all services <IconArrowRight width={16} height={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Where we work"
            title="Sectors served"
            lede="ABS delivers MEP engineering and facility management across a range of commercial and public-infrastructure environments."
          />
          <div className="home-sectors grid">
            {SECTORS.map((s, i) => (
              <Reveal className="home-sector-chip" delay={i * 50} key={s.title}>
                <s.icon width={30} height={30} aria-hidden="true" />
                <span>{s.title}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container home-approach">
          <Reveal className="home-approach__copy">
            <span className="eyebrow">Our approach</span>
            <h2>Delight our customers through relentless delivery of world-class service.</h2>
            <p>
              We operate as an end-to-end solution provider, led by an experienced engineering
              team, with a deliberate focus on the customers we serve best.
            </p>
            <Link to="/approach" className="home-approach__link">
              Read our vision &amp; solutions <IconArrowRight width={16} height={16} />
            </Link>
          </Reveal>
          <Reveal className="home-approach__visual" delay={120} aria-hidden="true">
            <svg viewBox="0 0 200 200" className="home-approach__mark">
              <circle cx="100" cy="100" r="70" fill="none" stroke="#DCE4E9" strokeWidth="1.4" />
              <circle cx="100" cy="70" r="30" fill="none" stroke="#2272B9" strokeWidth="1.4" />
              <circle cx="76" cy="120" r="30" fill="none" stroke="#16324D" strokeWidth="1.4" />
              <circle cx="124" cy="120" r="30" fill="none" stroke="#E29A3C" strokeWidth="1.4" />
            </svg>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
