const ProjectCard = ({ title, category, description, image }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 hover-card">
        <div className="portfolio-img-box">
          <img src={image} alt={title} className="card-img-top portfolio-img" />
        </div>
        <div className="card-body p-4 d-flex flex-column">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
              {category}
            </span>
            <i className="bi bi-arrow-up-right text-muted"></i>
          </div>
          <h5 className="fw-bold mb-2">{title}</h5>
          <p className="text-muted small mb-0">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
