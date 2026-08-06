import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";

export default function ProjectsSection() {
  const sortedProjects = [...projects].sort(
    (left, right) => Number(Boolean(right.isLatest)) - Number(Boolean(left.isLatest)),
  );

  return (
    <section className="section-shell projects-section" id="projects">
      <div className="section-rail">
        <span className="section-number">03</span>
        <SectionHeading
          eyebrow="Proyek Unggulan"
          title="Proyek pilihan yang menunjukkan cara saya merancang, membangun, dan menyempurnakan produk."
          description="Saya memilih karya yang paling relevan dengan pengalaman fullstack, pelacakan pekerjaan, dashboard multi-peran, RBAC, design system, dan infrastruktur production."
          action={
            <a
              className="inline-link"
              href="https://github.com/Basith-08?tab=repositories"
              target="_blank"
              rel="noreferrer"
            >
              Jelajahi semua repo <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </a>
          }
        />
      </div>

      <div className="projects-grid">
        {sortedProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index + 1} />
        ))}
      </div>
    </section>
  );
}
