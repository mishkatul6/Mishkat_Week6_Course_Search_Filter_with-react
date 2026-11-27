const navLinks = [
  { label: "Home", href: "home.html" },
  { label: "About", href: "about.html" },
  { label: "Events", href: "events.html" },
  { label: "Courses", href: "index.html", active: true },
  { label: "Contact", href: "contact.html" }
];

function Navbar() {
  return (
    <nav className="site-nav navbar navbar-expand">
      <div className="container justify-content-center">
        <ul className="navbar-nav flex-row flex-wrap justify-content-center gap-2 gap-md-3">
          {navLinks.map((link) => (
            <li className="nav-item" key={link.label}>
              <a
                className={`nav-link ${link.active ? "active" : ""}`}
                href={link.href}
                aria-current={link.active ? "page" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
