import { Link } from "react-router-dom";
import { IconMail, IconPin } from "./icons/ServiceIcons.jsx";
import SchematicDivider from "./SchematicDivider.jsx";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <SchematicDivider tone="dark" />
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img src="/images/logo.png" alt="" width="44" height="37" />
          <p className="site-footer__name">Ampere Building Services Pvt Ltd</p>
          <p className="site-footer__tag">MEP Engineering, Projects &amp; Operation and Maintenance</p>
        </div>

        <div>
          <h6>Navigate</h6>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/sectors">Sectors Served</Link></li>
            <li><Link to="/approach">Vision &amp; Solutions</Link></li>
            <li><Link to="/team">Team</Link></li>
          </ul>
        </div>

        <div>
          <h6>Services</h6>
          <ul>
            <li><Link to="/services#hvac">HVAC</Link></li>
            <li><Link to="/services#electrical">Electrical Contracting</Link></li>
            <li><Link to="/services#fire-plumbing">Fire Fighting &amp; Plumbing</Link></li>
            <li><Link to="/services#facility-management">Facility Management</Link></li>
          </ul>
        </div>

        <div>
          <h6>Contact</h6>
          <ul className="site-footer__contact">
            <li>
              <IconPin width={18} height={18} />
              <span>13th Floor, Bengal Eco Intelligent Park, EM Bypass Road, Salt Lake City, Sector V, Kolkata – 700091, West Bengal, India</span>
            </li>
            <li>
              <IconMail width={18} height={18} />
              <a href="mailto:mrinalsarkar@amperebs.com">mrinalsarkar@amperebs.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>&copy; {year} Ampere Building Services Private Limited. All rights reserved.</p>
        <p className="site-footer__hq">Headquartered in Kolkata · Serving East India</p>
      </div>
    </footer>
  );
}
