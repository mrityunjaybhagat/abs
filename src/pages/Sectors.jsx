import SectionHeading from "../components/SectionHeading.jsx";
import SectorCard from "../components/SectorCard.jsx";
import CtaBand from "../components/CtaBand.jsx";
import {
  IconIndustrial,
  IconHospital,
  IconAirport,
  IconPharma,
  IconMall,
  IconOffice,
  IconHotel,
  IconRailway,
} from "../components/icons/SectorIcons.jsx";
import "./Sectors.css";

const SECTORS = [
  { icon: IconIndustrial, title: "Industrial Projects", description: "MEP systems built for the demands of manufacturing and process facilities." },
  { icon: IconHospital, title: "Hospitals", description: "Critical HVAC, electrical and fire-safety systems for healthcare environments." },
  { icon: IconAirport, title: "Airports", description: "Building services engineered for high-occupancy, high-uptime infrastructure." },
  { icon: IconPharma, title: "Pharma Industry", description: "Environmental and utility systems suited to controlled manufacturing spaces." },
  { icon: IconMall, title: "Malls", description: "HVAC, fire fighting and electrical systems for large retail environments." },
  { icon: IconOffice, title: "Office Complexes", description: "Facility management and MEP maintenance for commercial workspaces." },
  { icon: IconHotel, title: "Hotels", description: "Building services that support hospitality operations around the clock." },
  { icon: IconRailway, title: "Indian Railway", description: "RMPU escorting and maintenance services for Railway AC coaches (future plan)." },
];

export default function Sectors() {
  return (
    <>
      <section className="section sectors-hero">
        <div className="container">
          <SectionHeading
            eyebrow="Where we work"
            title="Sectors served"
            lede="ABS delivers MEP engineering, projects and operation & maintenance across a range of commercial, industrial and public-infrastructure environments."
          />
          <div className="sectors-grid grid">
            {SECTORS.map((s, i) => (
              <SectorCard key={s.title} {...s} delay={i * 60} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your sector, our engineering"
        title="Don't see your facility type listed?"
        lede="Our core disciplines — HVAC, electrical, fire fighting & plumbing, and facility management — apply across most commercial and industrial environments."
      />
    </>
  );
}
