export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-4 mt-5 bg-dark text-light">
      <div className="container text-center small">
        <p className="mb-1">
          &copy; {year} Mai Bresson Krøner – Full-stack Web Developer & Designer
        </p>
        <p className="mb-0">
          Open to roles, collaborations and freelance projects.
        </p>
      </div>
    </footer>
  );
}