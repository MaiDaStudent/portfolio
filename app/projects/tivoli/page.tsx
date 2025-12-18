export default function TivoliProjectPage() {
  return (
    <div className="container">
      <header className="mb-4">
        <p className="text-uppercase text-muted mb-2">Project</p>
        <h1 className="h2 fw-bold mb-1">Tivoli Internal Service – Booking Tool</h1>
        <p className="text-muted mb-0">Product design &amp; system architecture</p>
      </header>

      <div className="row g-4">
        <div className="col-lg-8">
          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h5 mb-3">Overview</h2>
            <p className="mb-0">
              A concept for an internal booking tool designed to reduce friction in
              operational workflows and improve clarity across stakeholders.
            </p>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h5 mb-3">What the project is</h2>
            <p className="mb-0">
              The tool supports staff in managing deliveries and special guests entering
              through backstage areas. The focus is clear information, accountability,
              and fewer manual handovers.
            </p>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="h5 mb-3">Process</h2>
            <ul className="mb-0">
              <li className="mb-2">
                Mapped the workflow and identified where information gets lost or repeated.
              </li>
              <li className="mb-2">
                Defined user flows and the minimum steps needed to keep the process fast and clear.
              </li>
              <li className="mb-0">
                Designed a structured data model to support future features like dashboards and role-based views.
              </li>
            </ul>
          </section>

          <div className="mt-4">
            <a href="/projects" className="btn btn-outline-dark btn-sm">
              ← Back to Projects
            </a>
          </div>
        </div>

        <div className="col-lg-4">
          <aside className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="h6 text-uppercase text-muted mb-2">Tech</h2>
            <div className="d-flex flex-wrap">
              <span className="skill-badge">UX</span>
              <span className="skill-badge">Information architecture</span>
              <span className="skill-badge">Database design</span>
              <span className="skill-badge">Accessibility mindset</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}