import SectionHeading from "./SectionHeading";
import { processItems } from "../data/portfolio";

export default function ProcessSection() {
  return (
    <section className="section-shell process-section" id="process">
      <div className="section-rail">
        <span className="section-number">04</span>
        <SectionHeading
          className="section-heading-compact"
          eyebrow="Nilai yang Saya Bawa"
          title="Saya tidak hanya mengejar fitur selesai, tetapi juga kualitas implementasi dan kejelasan sistemnya."
        />
      </div>

      <div className="process-list">
        {processItems.map((item) => (
          <article className="process-card" key={item.number}>
            <span className="item-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
