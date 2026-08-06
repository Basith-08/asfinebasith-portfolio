import SectionHeading from "./SectionHeading";
import { aboutCards } from "../data/portfolio";

export default function AboutSection() {
  return (
    <section className="section-shell about-section" id="about">
      <div className="section-rail">
        <span className="section-number">02</span>
        <SectionHeading
          className="section-heading-compact"
          eyebrow="Tentang Saya"
          title="Saya menikmati proses mengubah kebutuhan produk menjadi sistem yang rapi dan layak digunakan."
        />
      </div>

      <div className="about-cards">
        {aboutCards.map((card, index) => (
          <article className="about-item" key={card.title}>
            <span className="item-number">0{index + 1}</span>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
