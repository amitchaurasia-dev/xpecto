const About = ({ data }) => {
  if (!data) return null;

  return (
    <section id="about" className="py-5">
      <div className="container py-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <img
              src={data.image}
              alt={data.imageAlt || "About Us"}
              className="img-fluid rounded-4 shadow"
            />
          </div>
          <div className="col-lg-6">
            <span className="text-primary fw-semibold text-uppercase small d-block mb-2">
              {data.eyebrow}
            </span>
            <h2 className="fw-bold display-6 mb-3">{data.title}</h2>
            <p className="text-muted mb-4">{data.description}</p>
            <div className="row g-3 pt-2 border-top">
              {data.stats?.map((stat, idx) => (
                <div className="col-4" key={idx}>
                  <h4 className="fw-bold text-primary mb-0">{stat.value}</h4>
                  <small className="text-muted">{stat.label}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
