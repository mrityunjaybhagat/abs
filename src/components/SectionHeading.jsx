import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, lede, align = "left", size = "h2" }) {
  const Tag = size;
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag>{title}</Tag>
      {lede && <p className="section-heading__lede">{lede}</p>}
    </Reveal>
  );
}
