const Navbar = ({ brand, highlight, links }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top custom-navbar py-3">
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="#home">
          {brand}
          <span className="text-primary">{highlight}</span>
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            {links.map((item) => (
              <li className="nav-item" key={item.id}>
                <a className="nav-link nav-link-animated" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="nav-item mt-2 mt-lg-0">
              <a
                className="btn btn-gradient px-4 py-2 rounded-pill fw-semibold"
                href="#contact"
              >
                Get in Touch
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
