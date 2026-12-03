const Footer = ({ brandName }) => {
  return (
    <footer className="bg-dark text-light py-4 border-top border-secondary border-opacity-25">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <p className="mb-0 small text-secondary">
          © {new Date().getFullYear()}{" "}
          <strong className="text-light">{brandName}</strong>. All rights
          reserved.
        </p>
        <div className="d-flex gap-3">
          <a href="#home" className="text-secondary text-decoration-none small">
            Privacy
          </a>
          <a href="#home" className="text-secondary text-decoration-none small">
            Terms
          </a>
          <a
            href="#contact"
            className="text-secondary text-decoration-none small"
          >
            Support
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
