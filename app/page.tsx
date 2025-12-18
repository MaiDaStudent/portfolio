import ProjectCard, { Project } from "@/app/components/ProjectCard";

const projects: Project[] = [
  {
    title: "Tivoli Internal Service – Booking Tool",
    role: "Product design & system architecture",
    description:
      "Concept for an internal booking system to manage deliveries and special guests using Tivoli’s backstage entrances, with focus on clear flows and data structure.",
    tech: ["UX", "Information architecture", "Database design"],
    link: "/projects/tivoli",
  },
  {
    title: "Korean Skincare Webshop",
    role: "SSR vs CSR case study",
    description:
      "Two versions of the same webshop – one client-rendered React app and one server-rendered Next.js app – built to compare performance and developer experience.",
    tech: ["React", "Next.js", "Bootstrap"],
    link: "/projects/skincare",
  },
  {
    title: "Lemonade Stand – React & Next.js",
    role: "Frontend architecture & UI",
    description:
      "A small ecommerce-style app showcasing routing, state management and API integration in React and Next.js.",
    tech: ["React", "Next.js", "TypeScript"],
    link: "/projects/lemonade",
  }
];

export default function HomePage() {
  return (
    <div className="container">
      {/* HERO */}
      <section className="row mb-5">
        <div className="col-12">
          <div className="hero-section shadow-sm">
            <div className="row align-items-center">
              {/* Text column */}
              <div className="col-lg-7">
                <p className="text-uppercase text-muted mb-2">
                  Full-stack Web Developer & Designer
                </p>
                <h1 className="display-5 fw-bold mb-3">
                  Hello, I&apos;m Mai.
                </h1>
                <p className="lead mb-4">
                  I design and code user-friendly, well-structured web solutions
                  with a strong focus on <strong>accessibility</strong>,
                  <strong> sustainability</strong> and clear information
                  architecture.
                </p>

                <div className="mb-3">
                  <span className="skill-badge">React &amp; Next.js</span>
                  <span className="skill-badge">UX &amp; content</span>
                  <span className="skill-badge">Databases &amp; structure</span>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <a href="/projects" className="btn btn-dark btn-lg">
                    View my projects
                  </a>
                  <a href="/contact" className="btn btn-outline-dark btn-lg">
                    Let&apos;s work together
                  </a>
                </div>
              </div>

              {/* Code card column */}
              <div className="col-lg-5 mt-4 mt-lg-0">
                <div className="code-card">
                  <div className="mb-2">
                    <span className="comment">
                      {"// Small glimpse of how I think"}
                    </span>
                  </div>

                  <div>
                    <span className="keyword">function</span>{" "}
                    <span className="fn">buildSolution</span>
                    <span>{"() {"}</span>
                  </div>

                  <div>
                    &nbsp;&nbsp;focusOn(
                    <span className="string">{"'users'"} </span>
                    );
                  </div>

                  <div>
                    &nbsp;&nbsp;combine(
                    <span className="string">{"'UX'"} </span>,{" "}
                    <span className="string">{"'clean code'"} </span>,{" "}
                    <span className="string">{"'clear data structures'"} </span>
                    );
                  </div>

                  <div>
                    &nbsp;&nbsp;deliver(
                    <span className="string">{"'accessible'"} </span>,{" "}
                    <span className="string">{"'maintainable'"} </span>,{" "}
                    <span className="string">{"'useful'"} </span>
                    );
                  </div>

                  <div>
                    <span>{"}"}</span>
                  </div>
                </div>
              </div>
              {/* end code column */}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h3 mb-0">Selected projects</h2>
          <a href="/projects" className="btn btn-link">
            See all projects &rarr;
          </a>
        </div>
        <div className="row">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="row align-items-center">
        <div className="col-md-7 mb-3 mb-md-0">
          <h2 className="h3 mb-3">A bit about me</h2>
          <p>
            I&apos;m a web developer with a background in multimedia design. 
            I&apos;m comfortable moving between UX, coding, and structuring data 
            in a way that supports real user needs. I enjoy turning
            slightly messy, real-world processes into clear digital flows.
          </p>
          <p>
            I&apos;m especially interested in projects in culture, events and
            services – places where good tools actually make people&apos;s
            everyday work easier.
          </p>
        </div>
        <div className="col-md-5">
          <div className="border rounded-4 p-3 bg-white shadow-sm">
            <h3 className="h6 text-uppercase text-muted mb-2">
              Current toolbox
            </h3>
            <p className="mb-1">
              <strong>Frontend:</strong> HTML, CSS, Bootstrap, React, Next.js
            </p>
            <p className="mb-1">
              <strong>Backend:</strong> Node.js, Express, PHP, Laravel
            </p>
            <p className="mb-0">
              <strong>Other:</strong> MySQL, Docker, Git &amp; GitHub,
              accessibility-minded workflows
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}