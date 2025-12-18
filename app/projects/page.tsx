import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/app/lib/projects";

export default function ProjectsPage() {
  return (
    <div className="container">
      <header className="mb-4">
        <h1 className="h2 fw-bold mb-2">Projects</h1>
        <p className="text-muted mb-0">
          Selected work showing how I combine UX, clean code and structured thinking.
        </p>
      </header>

      <div className="row">
        {projects.map((p) => (
          <ProjectCard
            key={p.title}
            title={p.title}
            role={p.role}
            description={p.summary}
            tech={p.tech}
            link={p.link}
          />
        ))}
      </div>
    </div>
  );
}
