import Link from "next/link";

export type Project = {
  title: string;
  role: string;
  description: string;
  tech: string[];
  link?: string;
};

export default function ProjectCard({
  title,
  role,
  description,
  tech,
  link,
}: Project) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <div className="card-body d-flex flex-column">
          <h3 className="h5 card-title mb-1">{title}</h3>
          <p className="text-muted mb-3">{role}</p>
          <p className="card-text flex-grow-1">{description}</p>

          <div className="mb-3">
            {tech.map((t) => (
              <span key={t} className="skill-badge">
                {t}
              </span>
            ))}
          </div>

          {link && (
            <Link href={link} className="btn btn-outline-dark btn-sm mt-auto">
              View project
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}