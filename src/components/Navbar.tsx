export type Page = "about" | "resume" | "portfolio" | "blog" | "contact";

const NAV_ITEMS: { page: Page; label: string }[] = [
  { page: "about", label: "About" },
  { page: "resume", label: "Resume" },
  { page: "portfolio", label: "Portfolio" },
  { page: "blog", label: "Blog" },
  { page: "contact", label: "Contact" },
];

interface NavbarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        {NAV_ITEMS.map(({ page, label }) => (
          <li className="navbar-item" key={page}>
            <button
              className={`navbar-link${activePage === page ? " active" : ""}`}
              onClick={() => onNavigate(page)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
