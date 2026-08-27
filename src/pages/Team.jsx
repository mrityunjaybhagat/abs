import SectionHeading from "../components/SectionHeading.jsx";
import TeamChart from "../components/TeamChart.jsx";
import CtaBand from "../components/CtaBand.jsx";
import "./Team.css";

export default function Team() {
  return (
    <>
      <section className="section team-hero">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership & structure"
            title="An experienced team, organised by discipline"
            lede="ABS is led by an experienced management team, with departmental heads overseeing engineers and contractual site staff across each service line."
            align="center"
          />
        </div>
      </section>

      <section className="section section--alt team-chart-section">
        <div className="container">
          <TeamChart />
        </div>
      </section>

      <CtaBand
        eyebrow="Meet the team"
        title="Want to talk through your project with the right department?"
        lede="Reach out and we'll route your enquiry to the team best placed to help."
      />
    </>
  );
}
