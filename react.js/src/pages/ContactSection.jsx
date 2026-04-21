import { useState } from "react";
import { api } from "../api.js";

const GOLD = "#C9A84C";
const DARK = "#0a0a0a";

const FALLBACK_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15131.785317454271!2d73.83416045!3d18.5313337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf7bd117eb4b%3A0x67db2cc257216a69!2sShivajinagar%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

const styles = `
.contact-section { background: #F5F0E8; padding: 6rem 4rem; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-top: 4rem; }
.ci-item { display: flex; gap: 1rem; align-items: flex-start; margin-bottom: 1.5rem; }
.ci-icon { color: ${GOLD}; font-size: 1.2rem; flex-shrink: 0; }
.ci-text { font-size: .85rem; color: #555; line-height: 1.7; }

/* Map Wrapper */
.map-container {
  margin-top: 2rem;
  width: 100%;
  height: 250px;
  overflow: hidden;
  border-radius: 4px;
}
.map-container iframe { width: 100%; height: 100%; border: 0; }

/* Form */
.contact-form-wrapper {
  background: #fff;
  padding: 3rem;
  box-shadow: 0 15px 35px rgba(0,0,0,0.05);
  border-radius: 8px;
}
.contact-form-group { margin-bottom: 1.25rem; }
.contact-form-group label {
  display: block; font-size: .75rem; font-weight: 600; text-transform: uppercase;
  letter-spacing: 1px; color: #666; margin-bottom: .5rem;
}
.contact-form-group input,
.contact-form-group select,
.contact-form-group textarea {
  width: 100%; padding: .85rem 1rem; border: 1px solid rgba(0,0,0,0.15);
  font-family: 'DM Sans', sans-serif; font-size: .85rem; background: #fafafa;
  outline: none; transition: all .3s; border-radius: 4px;
}
.contact-form-group input:focus,
.contact-form-group select:focus,
.contact-form-group textarea:focus { border-color: ${GOLD}; background: #fff; box-shadow: 0 0 0 2px rgba(201,168,76,0.1); }
.contact-form-group textarea { height: 120px; resize: none; }
.contact-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.contact-form-error { color: #b00020; font-size: .8rem; margin-bottom: 1rem; }

.contact-success {
  padding: 3rem; text-align: center; background: ${DARK}; color: #fff; border-radius: 8px;
}
.contact-success-icon { font-size: 2rem; margin-bottom: 1rem; }
.contact-success-title { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: ${GOLD}; }
.contact-success-sub { color: rgba(255,255,255,0.5); margin-top: .75rem; font-size: .85rem; }

@media (max-width: 768px) {
  .contact-section { padding: 4rem 1.5rem; }
  .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
  .contact-form-row { grid-template-columns: 1fr; }
  .contact-form-wrapper { padding: 2rem; }
}
`;

function mapEmbedSrc(mapLink) {
  if (!mapLink || typeof mapLink !== "string") return FALLBACK_MAP_EMBED;
  return mapLink.includes("/maps/embed") ? mapLink : FALLBACK_MAP_EMBED;
}

export default function ContactSection({ contact, onNewInquiry }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "Residential",
    budget: "To be discussed",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return;

    const combinedMessage = `[Type: ${form.projectType}] [Budget: ${form.budget}] ${form.message}`;

    setSubmitting(true);
    setSubmitError("");
    try {
      const created = await api.createInquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: combinedMessage,
      });

      onNewInquiry?.({
        ...form,
        message: combinedMessage,
        id: created?.id ?? Date.now(),
        contacted: created?.contacted ?? false,
        date: created?.date ?? new Date().toISOString().split("T")[0],
      });

      setSubmitted(true);
      setForm({
        name: "",
        phone: "",
        email: "",
        projectType: "Residential",
        budget: "To be discussed",
        message: "",
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setSubmitError(err.message || "Could not send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <>
      <style>{styles}</style>

      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">
          <em>  Start Your Project</em>
          </h2>
          <div className="section-divider" />

          <div className="contact-grid">
            {/* Info */}
            <div>
              <div className="ci-item">
                <span className="ci-icon">📍</span>
                <div className="ci-text">{contact.address}</div>
              </div>
              <div className="ci-item">
                <span className="ci-icon">📞</span>
                <div className="ci-text">
                  <a href={`tel:${contact.phone}`} style={{ color: "inherit", textDecoration: "none" }}>{contact.phone}</a>
                </div>
              </div>
              <div className="ci-item">
                <span className="ci-icon">✉️</span>
                <div className="ci-text">
                   <a href={`mailto:${contact.email}`} style={{ color: "inherit", textDecoration: "none" }}>{contact.email}</a>
                </div>
              </div>

              {/* Interactive Google Map instead of simple text segments */}
              <div className="map-container">
                <iframe
                  title="Google Map Location"
                  src={mapEmbedSrc(contact?.mapLink)}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Advanced Form */}
            <div className="contact-form-wrapper">
              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success-icon">✓</div>
                  <div className="contact-success-title">Inquiry Received!</div>
                  <p className="contact-success-sub">
                    We'll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {submitError && (
                    <div className="contact-form-error" role="alert">
                      {submitError}
                    </div>
                  )}
                  <div className="contact-form-row">
                    <div className="contact-form-group">
                      <label>Your Name *</label>
                      <input
                        placeholder="name"
                        value={form.name}
                        onChange={update("name")}
                        required
                      />
                    </div>
                    <div className="contact-form-group">
                      <label>Phone Number *</label>
                      <input
                        placeholder="+91 xxxxx xxxxx"
                        value={form.phone}
                        onChange={update("phone")}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="contact-form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="email"
                      value={form.email}
                      onChange={update("email")}
                    />
                  </div>

                  <div className="contact-form-row">
                     <div className="contact-form-group">
                       <label>Project Type</label>
                       <select value={form.projectType} onChange={update("projectType")}>
                         <option>Residential</option>
                         <option>Commercial</option>
                         <option>Industrial Plant</option>
                         <option>Row Houses / Villas</option>
                         <option>Other</option>
                       </select>
                     </div>
                     <div className="contact-form-group">
                       <label>Est. Budget</label>
                       <select value={form.budget} onChange={update("budget")}>
                         <option>To be discussed</option>
                         <option>Under ₹50L</option>
                         <option>₹50L - ₹1Cr</option>
                         <option>₹1Cr - ₹5Cr</option>
                         <option>₹5Cr+</option>
                       </select>
                     </div>
                  </div>

                  <div className="contact-form-group">
                    <label>Project Details *</label>
                    <textarea
                      placeholder="Tell us about your project..."
                      value={form.message}
                      onChange={update("message")}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: "100%", padding: "1rem" }}
                    disabled={submitting}
                  >
                    {submitting ? "Sending…" : "Send Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
