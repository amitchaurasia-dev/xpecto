const SectionHeader = ({ eyebrow, title, subtitle, align = "center" }) => {
  const alignmentClass =
    align === "center" ? "text-center mx-auto" : "text-start";

  return (
    <div className={`mb-5 ${alignmentClass}`} style={{ maxWidth: "650px" }}>
      {eyebrow && (
        <span className="text-primary fw-semibold text-uppercase small tracking-wider d-block mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="fw-bold display-6 mb-3">{title}</h2>
      {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
