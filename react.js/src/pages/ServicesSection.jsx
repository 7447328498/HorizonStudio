const GOLD = "#C9A84C";

const styles = `
.services-section { background: #F8F6F2; padding: 6rem 4rem; }

.revision-banner {
  background: #fff;
  border: 1px solid rgba(201,168,76, 0.4);
  border-left: 4px solid ${GOLD};
  padding: 1.5rem 2rem;
  margin-top: 3rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.revision-icon { font-size: 2rem; color: ${GOLD}; }
.revision-text strong { font-family: 'Playfair Display', serif; font-size: 1.1rem; color: #000; }
.revision-text p { font-size: .85rem; color: #555; margin-top: .25rem; }

.services-grid {
  display: grid; grid-template-columns: repeat(5, 1fr);
  gap: 1.5rem; margin-top: 3rem;
}
.service-card {
  background: #fff; padding: 2rem 1.5rem;
  border: 1px solid rgba(0,0,0,0.08); transition: all .4s; cursor: default;
}
.service-card:hover {
  border-color: ${GOLD}; transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}
.service-icon { font-size: 2rem; margin-bottom: 1rem; }
.service-title {
  font-family: 'Playfair Display', serif; font-size: 1rem;
  font-weight: 600; margin-bottom: .75rem;
}
.service-desc { font-size: .8rem; color: #666; line-height: 1.7; }

@media (max-width: 1024px) {
  .services-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 768px) {
  .services-section { padding: 4rem 1.5rem; }
  .services-grid { grid-template-columns: repeat(2, 1fr); }
  .revision-banner { flex-direction: column; text-align: center; }
}
`;

export default function ServicesSection({ services }) {
  return (
    <>
      <style>{styles}</style>

      <section id="services" className="services-section">
        <div className="container">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">
           <em>OurExpertise</em>
          </h2>
          <div className="section-divider" />

          {/* 3 Revision Rounds Callout */}
          <div className="revision-banner">
            <div className="revision-icon">🔄</div>
            <div className="revision-text">
              <strong>3 Revision Rounds Guaranteed</strong>
              <p>We ensure perfection. Let's refine the plans together until they align flawlessly with your vision.</p>
            </div>
          </div>

          <div className="services-grid">
            {services.map((s) => (
              <div key={s.id} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <div className="service-title">{s.title}</div>
                <p className="service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
