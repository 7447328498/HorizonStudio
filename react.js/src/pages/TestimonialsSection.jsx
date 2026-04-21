const GOLD = "#C9A84C";

const styles = `
.testimonials-section { background: #F8F6F2; padding: 6rem 4rem; }
.testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-top: 4rem; }
.testi-card {
  background: #fff; padding: 2.5rem;
  border: 1px solid rgba(0,0,0,0.08); transition: all .3s;
}
.testi-card:hover { border-color: ${GOLD}; transform: translateY(-3px); }
.testi-stars { color: ${GOLD}; font-size: 1.1rem; margin-bottom: 1rem; }
.testi-text {
  font-family: 'Cormorant Garamond', serif; font-size: 1.05rem;
  line-height: 1.8; color: #444; font-style: italic; margin-bottom: 1.5rem;
}
.testi-name { font-weight: 500; font-size: .85rem; }
.testi-company { font-size: .75rem; color: #999; }

@media (max-width: 768px) {
  .testimonials-section { padding: 4rem 1.5rem; }
  .testi-grid { grid-template-columns: 1fr; }
}
`;

export default function TestimonialsSection({ testimonials }) {
  return (
    <>
      <style>{styles}</style>

      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-label">Client Voices</div>
          <h2 className="section-title">
          <em>  What Our Clients Say</em>
          </h2>
          <div className="section-divider" />

          <div className="testi-grid">
            {testimonials.map((t) => (
              <div key={t.id} className="testi-card">
                <div className="testi-stars">{"★".repeat(t.rating)}</div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-name">{t.name}</div>
                <div className="testi-company">{t.company}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
