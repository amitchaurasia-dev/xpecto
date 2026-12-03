const PrimaryButton = ({
  label,
  href,
  variant = "primary",
  size = "lg",
  onClick,
  type = "button",
  className = "",
}) => {
  const btnClass = `btn btn-${variant} btn-${size} px-4 fw-semibold ${className}`;

  if (href) {
    return (
      <a href={href} className={btnClass}>
        {label}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={btnClass}>
      {label}
    </button>
  );
};

export default PrimaryButton;
