export default function AboutPage() {
  return (
    <div className="container">
      {/* Header */}
      <header className="mb-4">
        <h1 className="h2 fw-bold mb-2">About</h1>
        <p className="text-muted mb-0">
          Full-stack web developer &amp; designer with a UX mindset and a love
          for well-structured, real-world solutions.
        </p>
      </header>

      <div className="row g-4">
        {/* Main content */}
        <div className="col-lg-8">
          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h4 mb-3">Hi, I&apos;m Mai 👋</h2>
            <p className="mb-3">
              I&apos;m comfortable moving between UX, coding, and structuring
              data in a way that supports real user needs. I enjoy building
              solutions that feel intuitive, are easy to maintain, and actually
              make someone&apos;s day easier.
            </p>
            <p className="mb-0">
              I care about accessibility and sustainability — not as buzzwords,
              but as practical design choices: clear language, smart structure,
              inclusive UX patterns, and efficient, scalable implementations.
            </p>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h4 mb-3">How I work</h2>
            <ul className="mb-0">
              <li className="mb-2">
                <strong>Start with clarity:</strong> I map the user journey,
                define the real problem, and keep scope realistic.
              </li>
              <li className="mb-2">
                <strong>Design with intention:</strong> clean UI, accessible
                patterns, and content that guides the user.
              </li>
              <li className="mb-2">
                <strong>Build with structure:</strong> reusable components,
                consistent naming, and data models that make sense.
              </li>
              <li className="mb-0">
                <strong>Iterate fast:</strong> small improvements, feedback, and
                polish where it matters most.
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="h4 mb-3">What I&apos;m looking for</h2>
            <p className="mb-0">
              I&apos;m open to opportunities where I can contribute as a
              full-stack web developer with strong UX awareness — especially in
              teams building tools for real people, real workflows, and real
              environments (culture, events, service, operations, and internal
              systems).
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          <aside className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="h5 mb-3">Quick facts</h2>

            <div className="mb-3">
              <div className="text-uppercase text-muted small mb-1">Role</div>
              <div>Full-stack Web Developer &amp; Designer</div>
            </div>

            <div className="mb-3">
              <div className="text-uppercase text-muted small mb-2">
                Core strengths
              </div>
              <div className="d-flex flex-wrap">
                <span className="skill-badge">Accessibility</span>
                <span className="skill-badge">Information architecture</span>
                <span className="skill-badge">Component-based UI</span>
                <span className="skill-badge">Structured data thinking</span>
                <span className="skill-badge">Sustainability mindset</span>
              </div>
            </div>

            <div className="mb-3">
              <div className="text-uppercase text-muted small mb-2">
                Tech (current)
              </div>
              <div className="d-flex flex-wrap">
                <span className="skill-badge">React</span>
                <span className="skill-badge">Next.js</span>
                <span className="skill-badge">TypeScript</span>
                <span className="skill-badge">Node.js</span>
                <span className="skill-badge">Express</span>
                <span className="skill-badge">SQL</span>
                <span className="skill-badge">GitHub</span>
                <span className="skill-badge">Bootstrap</span>
              </div>
            </div>

            <div className="mt-4">
              <a href="/projects" className="btn btn-dark w-100 mb-2">
                View projects
              </a>
              <a href="/contact" className="btn btn-outline-dark w-100">
                Contact me
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}