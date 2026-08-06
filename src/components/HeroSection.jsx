import { heroStats } from "../data/portfolio";

export default function HeroSection() {
  return (
    <section className="hero section-shell">
      <div className="hero-copy">
        <p className="hero-kicker"><span>01</span> Pengembangan Fullstack · REST API · Produk Digital</p>
        <h1>
          Sistem yang jelas, dari backend sampai pengalaman pengguna.
        </h1>
        <p className="hero-text">
          Saya As Fine Basith, mahasiswa informatika dengan pengalaman sebagai Fullstack Developer
          di PT Tata Informasi Asia. Saya berfokus pada pengembangan aplikasi web dengan Laravel,
          Vue, React, dan Go, perancangan RESTful API, integrasi frontend-backend, desain database,
          dan optimasi performa untuk kebutuhan sistem yang dipakai secara nyata.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Lihat Karya Pilihan
          </a>
          <a
            className="button button-secondary"
            href="https://github.com/Basith-08"
            target="_blank"
            rel="noreferrer"
          >
            Buka GitHub
          </a>
        </div>

        <div className="hero-facts" aria-label="Ringkasan profil">
          {heroStats.map((stat) => (
            <article className="hero-fact" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="hero-visual">
        <div className="portrait-frame">
          <img src="/img/profil.png" alt="As Fine Basith mengamati karya seni di galeri" className="portrait" />
          <span className="portrait-stamp">AF / 2026</span>
        </div>

        <div className="hero-caption">
          <span>Fokus saat ini</span>
          <strong>Sistem / Produk / Infrastruktur</strong>
        </div>
      </div>
    </section>
  );
}
