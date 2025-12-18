export type ProjectItem = {
  title: string;
  role: string;
  summary: string;
  tech: string[];
  link: string; // ✅ add this
};

export const projects: ProjectItem[] = [
  {
    title: "Tivoli Internal Service – Booking Tool",
    role: "Product design & system architecture",
    summary:
      "A concept for an internal booking tool that reduces friction in operational workflows and improves clarity across stakeholders.",
    tech: ["UX", "Information architecture", "Database design"],
    link: "/projects/tivoli",
  },
  {
    title: "Korean Skincare Webshop",
    role: "SSR vs CSR architecture exploration",
    summary:
      "Two versions of the same webshop built to compare client-side and server-side rendering approaches in practice.",
    tech: ["React", "Next.js", "Bootstrap"],
    link: "/projects/skincare",
  },
  {
    title: "Lemonade Stand – React & Next.js",
    role: "Frontend architecture & UI",
    summary:
      "An ecommerce-style app demonstrating routing, state handling and API-driven UI patterns.",
    tech: ["React", "Next.js", "TypeScript"],
    link: "/projects/lemonade",
  },
];