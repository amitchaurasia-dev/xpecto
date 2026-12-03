import PrimaryButton from "../common/PrimaryButton";

const Hero = ({ data }) => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill bg-white bg-opacity-10 border border-white border-opacity-10 mb-4">
              <span className="badge rounded-pill bg-primary">NEW</span>
              <span className="small text-light fw-medium">{data.badge}</span>
            </div>

            <h1 className="display-4 fw-bold mb-3 lh-sm">
              Crafting Fast &{" "}
              <span className="text-gradient">Scalable Digital</span> Products
            </h1>

            <p className="lead text-light opacity-75 mb-4">
              {data.description}
            </p>

            <div className="d-flex flex-wrap gap-3 mb-4">
              <PrimaryButton
                label={data.primaryCta.label}
                href={data.primaryCta.href}
                className="btn-gradient"
              />
              <PrimaryButton
                label={data.secondaryCta.label}
                href={data.secondaryCta.href}
                variant="outline-light"
              />
            </div>

            <div className="d-flex align-items-center gap-4 pt-2 text-light opacity-75 small">
              <span>
                <i className="bi bi-check-circle-fill text-primary me-1"></i>{" "}
                Clean React Code
              </span>
              <span>
                <i className="bi bi-check-circle-fill text-primary me-1"></i>{" "}
                Bootstrap 5 Grid
              </span>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <div className="hero-img-wrapper">
              <img src={data.image} alt={data.imageAlt} className="img-fluid" />
              <div className="floating-badge d-none d-sm-flex align-items-center gap-3 text-start">
                <div className="bg-primary bg-opacity-25 text-primary rounded-3 p-2 fs-4">
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <div>
                  <div className="fw-bold small">99.8% Performance</div>
                  <div
                    className="text-secondary"
                    style={{ fontSize: "0.75rem" }}
                  >
                    Optimized Component Tree
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
