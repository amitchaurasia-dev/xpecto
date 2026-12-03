const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 p-4 hover-card">
        <div className="card-body">
          <div className="icon-box mb-4">
            <i className={`bi ${icon}`}></i>
          </div>
          <h5 className="fw-bold mb-3">{title}</h5>
          <p className="text-muted mb-0">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
