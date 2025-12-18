"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      message: String(form.get("message") || ""),
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(res.ok ? "sent" : "error");
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <div className="container">
      <header className="mb-4">
        <h1 className="h2 fw-bold mb-2">Contact</h1>
        <p className="text-muted mb-0">
          Use the form below to get in touch. I’ll reply as soon as possible.
        </p>
      </header>

      <div className="row g-4 align-items-stretch">
        {/* Form */}
        <div className="col-lg-7">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100">
            <h2 className="h5 mb-3">Send a message</h2>

            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  rows={6}
                  required
                />
              </div>

              <div className="d-flex align-items-center gap-3">
                <button
                  className="btn btn-dark"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Send"}
                </button>

                {status === "sent" && (
                  <span className="text-success">
                    ✅ Message sent. Thank you!
                  </span>
                )}
                {status === "error" && (
                  <span className="text-danger">
                    ❌ Something went wrong. Please email me instead.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right column */}
        <div className="col-lg-5">
          <div className="bg-white rounded-4 shadow-sm p-4 h-100 d-flex flex-column">
            <h2 className="h5 mb-3">Quick details</h2>

            <div className="mb-3">
              <div className="text-uppercase text-muted small mb-1">Email</div>
              <a
                className="link-dark fw-semibold"
                href="mailto:mai.bkroner@gmail.com"
              >
                mai.bkroner@gmail.com
              </a>
            </div>

            <div className="mb-3">
              <div className="text-uppercase text-muted small mb-1">
                Response time
              </div>
              <div>Typically within 24–48 hours.</div>
            </div>

            <div className="mb-4">
              <div className="text-uppercase text-muted small mb-2">
                Helpful to include
              </div>
              <ul className="mb-0">
                <li>What you want to build</li>
                <li>Timeline or deadline</li>
                <li>Budget range (optional)</li>
                <li>Links or references</li>
              </ul>
            </div>

            {/* Tip pinned to bottom */}
            <div className="mt-auto">
              <div className="border rounded-4 p-3 bg-light">
                <p className="mb-1 fw-semibold">Tip</p>
                <p className="mb-0 small text-muted">
                  If you’re not sure what you need yet, describe your goal and
                  current situation — I can help you clarify scope and next
                  steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}