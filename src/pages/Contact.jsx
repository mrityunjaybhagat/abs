import { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import Reveal from "../components/Reveal.jsx";
import { IconPin, IconMail, IconClock } from "../components/icons/ServiceIcons.jsx";
import "./Contact.css";

const ADDRESS = "13th Floor, Bengal Eco Intelligent Park, EM Bypass Road, Salt Lake City, Sector V, Kolkata – 700091, West Bengal, India";
const EMAIL = "mrinalsarkar@amperebs.com";
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  "Bengal Eco Intelligent Park, EM Bypass Road, Sector V, Salt Lake, Kolkata"
)}&output=embed`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Website enquiry — ${form.company || form.name || "New enquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <>
      <section className="section contact-hero">
        <div className="container">
          <SectionHeading
            eyebrow="Get in touch"
            title="Tell us about your facility"
            lede="Reach out with your requirement and our team will follow up to scope the right service."
          />
        </div>
      </section>

      <section className="section contact-main">
        <div className="container contact-grid">
          <Reveal className="contact-details">
            <div className="contact-detail">
              <IconPin width={24} height={24} aria-hidden="true" />
              <div>
                <h6>Office</h6>
                <p>{ADDRESS}</p>
              </div>
            </div>
            <div className="contact-detail">
              <IconMail width={24} height={24} aria-hidden="true" />
              <div>
                <h6>Email</h6>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>
            <div className="contact-detail">
              <IconClock width={24} height={24} aria-hidden="true" />
              <div>
                <h6>Response time</h6>
                <p>We aim to respond to enquiries within one business day.</p>
              </div>
            </div>

            <div className="contact-map">
              <iframe
                title="Ampere Building Services office location"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal className="contact-form-card" delay={100}>
            <h5>Send an enquiry</h5>
            <p className="contact-form-card__note">
              This opens a pre-filled email to {EMAIL} in your mail app — nothing is submitted to a server.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = mailtoHref;
              }}
            >
              <label>
                Name
                <input type="text" required value={form.name} onChange={update("name")} />
              </label>
              <label>
                Company
                <input type="text" value={form.company} onChange={update("company")} />
              </label>
              <label>
                Email
                <input type="email" required value={form.email} onChange={update("email")} />
              </label>
              <label>
                What do you need?
                <textarea rows="5" required value={form.message} onChange={update("message")} />
              </label>
              <button type="submit" className="btn btn-primary">Send enquiry</button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
