import { useState } from "react";
import SectionHeader from "../common/SectionHeader";
import PrimaryButton from "../common/PrimaryButton";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ submitted: false, error: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ submitted: false, error: "Please fill in all fields." });
      return;
    }
    setStatus({ submitted: true, error: "" });
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus({ submitted: false, error: "" }), 4000);
  };

  return (
    <section id="contact" className="py-5">
      <div className="container py-4">
        <SectionHeader
          eyebrow="Contact Us"
          title="Let’s Build Something Great"
          subtitle="Have a project or opportunity in mind? Drop a message or visit our location."
        />

        <div className="row g-4 align-items-stretch">
          {/* Left Side: Contact Form */}
          <div className="col-lg-6">
            <div className="card h-100 p-4 p-md-5 hover-card">
              {status.submitted && (
                <div className="alert alert-success" role="alert">
                  Message sent successfully! We will get back to you soon.
                </div>
              )}
              {status.error && (
                <div className="alert alert-danger" role="alert">
                  {status.error}
                </div>
              )}
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-medium">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className="form-control form-control-lg"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-medium">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="form-control form-control-lg"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="message" className="form-label fw-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    className="form-control form-control-lg"
                    placeholder="Tell us about your requirements..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <PrimaryButton
                  type="submit"
                  label="Send Message"
                  className="btn-gradient w-100"
                />
              </form>
            </div>
          </div>

          {/* Right Side: Interactive Map + Quick Info */}
          <div className="col-lg-6">
            <div className="card h-100 hover-card overflow-hidden d-flex flex-column">
              <div className="flex-grow-1" style={{ minHeight: "340px" }}>
                <iframe
                  title="Office Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224357.4793357511!2d77.23701046750298!3d28.52211740821276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a43173357b%3A0x37ffce30c87cc03f!2sNoida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div className="p-4 bg-light border-top">
                <div className="row g-3">
                  <div className="col-sm-6 d-flex align-items-start gap-2">
                    <i className="bi bi-geo-alt-fill text-primary fs-5"></i>
                    <div>
                      <div className="fw-semibold small">Our Location</div>
                      <div className="text-muted small">
                        Sector 62, Noida, UP
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6 d-flex align-items-start gap-2">
                    <i className="bi bi-envelope-fill text-primary fs-5"></i>
                    <div>
                      <div className="fw-semibold small">Email Us</div>
                      <div className="text-muted small">
                        contact@devcraft.io
                      </div>
                    </div>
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

export default ContactSection;
