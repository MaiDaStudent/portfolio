export default function SkincareProjectPage() {
  return (
    <div className="container">
      <header className="mb-4">
        <p className="text-uppercase text-muted mb-2">Project</p>
        <h1 className="h2 fw-bold mb-1">Korean Skincare Webshop</h1>
        <p className="text-muted mb-0">SSR vs CSR exploration</p>
      </header>

      <div className="row g-4">
        <div className="col-lg-8">
          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h5 mb-3">Overview</h2>
            <p className="mb-0">
              Two implementations of the same webshop created to compare client-side and server-side
              rendering approaches in practice.
            </p>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4 mb-4">
            <h2 className="h5 mb-3">What the project is</h2>
            <p className="mb-0">
              The goal is to understand how CSR and SSR affect structure, routing, performance,
              and developer experience — by building the same product flow in two different ways.
            </p>
          </section>

          <section className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="h5 mb-3">Process</h2>
            <ul className="mb-0">
              <li className="mb-2">Created a consistent component structure to keep versions comparable.</li>
              <li className="mb-2">Built a CSR version focused on client-side state and interactivity.</li>
              <li className="mb-0">Built an SSR version in Next.js to explore routing and rendering patterns.</li>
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
              <span className="skill-badge">Bootstrap</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}