import React, { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "201212263192";
    const text = `New Portfolio Inquiry:\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Subject:* ${formData.subject}\n*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <>
      <style>{`
        .contact-section {
          background-color: #180D09;
          color: #DFD1C2;
          min-height: calc(100vh - 80px);
          padding: 60px 8%;
          font-family: 'Inter', 'Segoe UI', sans-serif;
        }
        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .contact-header {
          margin-bottom: 45px;
        }
        .contact-subtitle {
          color: #CAA378;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          display: block;
          margin-bottom: 10px;
        }
        .contact-title {
          font-size: 2.3rem;
          margin: 0 0 14px 0;
          font-weight: 700;
          color: #DFD1C2;
        }
        .contact-desc {
          color: rgba(223, 209, 194, 0.82);
          max-width: 620px;
          line-height: 1.7;
          margin: 0;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 32px;
          align-items: start;
        }
        .contact-info-card,
        .contact-form-card {
          background-color: #28150D;
          border: 1px solid rgba(202, 163, 120, 0.25);
          border-radius: 14px;
          padding: 30px;
        }
        .info-card-title {
          font-size: 1.35rem;
          margin: 0 0 12px 0;
          color: #DFD1C2;
        }
        .info-card-text {
          color: rgba(223, 209, 194, 0.8);
          font-size: 0.95rem;
          line-height: 1.65;
          margin: 0 0 26px 0;
        }
        .info-items {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 26px;
        }
        .info-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 14px 16px;
          background-color: #180D09;
          border: 1px solid rgba(202, 163, 120, 0.22);
          border-radius: 10px;
        }
        .info-label {
          color: #CAA378;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .info-value {
          color: #DFD1C2;
          font-size: 0.95rem;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .info-value:hover {
          color: #CAA378;
        }
        .social-links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .social-btn {
          background-color: #180D09;
          color: #DFD1C2;
          border: 1px solid rgba(202, 163, 120, 0.3);
          padding: 8px 14px;
          border-radius: 4px;
          font-size: 0.85rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .social-btn:hover {
          border-color: #CAA378;
          background-color: #CAA378;
          color: #0C0805;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .form-label {
          font-size: 0.88rem;
          font-weight: 600;
          color: #DFD1C2;
        }
        .form-input,
        .form-textarea {
          background-color: #180D09;
          border: 1px solid rgba(202, 163, 120, 0.3);
          border-radius: 6px;
          padding: 12px 14px;
          color: #DFD1C2;
          font-size: 0.95rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s ease;
        }
        .form-input:focus,
        .form-textarea:focus {
          border-color: #CAA378;
        }
        .form-textarea {
          min-height: 135px;
          resize: vertical;
        }
        .submit-btn {
          background-color: #CAA378;
          color: #0C0805;
          border: none;
          border-radius: 4px;
          padding: 13px 26px;
          font-size: 0.98rem;
          font-weight: 700;
          cursor: pointer;
          align-self: flex-start;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .submit-btn:hover {
          background-color: #DFD1C2;
          transform: translateY(-2px);
        }
        .success-snackbar {
          background-color: rgba(202, 163, 120, 0.14);
          border: 1px solid #CAA378;
          color: #DFD1C2;
          padding: 13px 16px;
          border-radius: 6px;
          font-size: 0.92rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 600px) {
          .contact-title {
            font-size: 1.85rem;
          }
          .form-row {
            grid-template-columns: 1fr;
          }
          .contact-info-card,
          .contact-form-card {
            padding: 22px;
          }
        }
      `}</style>

      <section className="contact-section" dir="ltr">
        <div className="contact-container">
          <div className="contact-header">
            <span className="contact-subtitle">GET IN TOUCH</span>
            <h1 className="contact-title">Let's Work Together</h1>
            <p className="contact-desc">
              Have a project in mind, need a responsive landing page, or want to
              collaborate on a React web app? Send a message and I'll get back
              to you soon.
            </p>
          </div>

          <div className="contact-grid">
            {/* العمود الأيسر: بيانات التواصل */}
            <div className="contact-info-card">
              <h2 className="info-card-title">Contact Information</h2>
              <p className="info-card-text">
                Available for freelance frontend development projects and custom
                web interfaces.
              </p>

              <div className="info-items">
                <div className="info-item">
                  <span className="info-label">Location</span>
                  <span className="info-value">Alexandria, Egypt</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Email</span>
                  <a href="mailto:omar7gh7@gmail.com" className="info-value">
                    omar7gh7@gmail.com
                  </a>
                </div>

                <div className="info-item">
                  <span className="info-label">Phone / WhatsApp</span>
                  <a
                    href="https://wa.me/201212263192"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-value"
                  >
                    01212263192
                  </a>
                </div>
              </div>

              <div className="social-links">
                <a
                  href="https://khamsat.com/user/code_minute"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  Khamsat ↗
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=100084918768918&locale=ar_AR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  Facebook ↗
                </a>
                <a
                  href="https://github.com/omar7gh7-alt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            {/* العمود الأيمن: نموذج الإرسال */}
            <div className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit}>
                {submitted && (
                  <div className="success-snackbar">
                    ✓ Message prepared! Redirecting you to WhatsApp to complete
                    sending.
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-input"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="Landing Page / React Web App"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about your project, timeline, and requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Send via WhatsApp ↗
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
