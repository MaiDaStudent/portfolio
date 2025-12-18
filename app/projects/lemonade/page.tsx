export default function LemonadeProjectPage() {
  return (
    <div className="container">
      <header className="mb-4">
        <p className="text-uppercase text-muted mb-2">Project</p>
        <h1 className="h2 fw-bold mb-1">Lemonade Stand – React &amp; Next.js</h1>
        <p className="text-muted mb-0">Frontend architecture &amp; UI</p>
      </header>

      <div className="row g-4">
        <div className="col-lg-8">
          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h5 mb-3">Overview</h2>
            <p className="mb-0">
              An ecommerce-style application demonstrating routing, reusable components,
              state handling, and API-driven UI patterns.
            </p>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h5 mb-3">What the project is</h2>
            <p className="mb-0">
              The focus is clean structure and a smooth UI: components that scale, predictable state,
              and pages that make navigation feel effortless.
            </p>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="h5 mb-3">Process</h2>
            <ul className="mb-0">
              <li className="mb-2">Defined clear component responsibilities and file structure.</li>
              <li className="mb-2">Implemented routing and UI state patterns for a simple buying flow.</li>
              <li className="mb-0">Integrated data fetching to practice API-driven rendering.</li>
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
              <span className="skill-badge">React</span>
              <span className="skill-badge">Next.js</span>
              <span className="skill-badge">TypeScript</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}