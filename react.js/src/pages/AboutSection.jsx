const GOLD = "#C9A84C";

const styles = `
.about-section { background: #fff; padding: 6rem 4rem; }
.about-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 6rem;
  align-items: center; margin-top: 4rem;
}
.about-img { position: relative; }
.about-img img { width: 100%; height: 550px; object-fit: cover; }
.about-img-accent {
  position: absolute; bottom: -2rem; right: -2rem;
  width: 200px; height: 200px; background: ${GOLD}; z-index: -1;
}
.about-quote {
  border-left: 3px solid ${GOLD}; padding-left: 1.5rem; margin-bottom: 2rem;
}
.about-quote p {
  font-family: 'Cormorant Garamond', serif; font-style: italic;
  font-size: 1.1rem; color: #333; line-height: 1.7;
}
.about-story { color: #555; line-height: 1.9; font-size: .9rem; margin-bottom: 1.5rem; }
.about-stat { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 2.5rem; }
.astat { border: 1px solid rgba(0,0,0,0.1); padding: 1.5rem; }
.astat-n { font-family: 'Playfair Display', serif; font-size: 2rem; color: ${GOLD}; }
.astat-l { font-size: .75rem; letter-spacing: 2px; text-transform: uppercase; color: #666; margin-top: .25rem; }

@media (max-width: 768px) {
  .about-section { padding: 4rem 1.5rem; }
  .about-grid { grid-template-columns: 1fr; gap: 3rem; }
  .about-img img { height: 320px; }
}
`;

export default function AboutSection({ about }) {
  return (
    <>
      <style>{styles}</style>

      <section id="about" className="about-section">
        <div className="container">
          <div className="section-label">About Us</div>
          <h2 className="section-title">
            Pune's Most Trusted <em>Construction Partners</em>
          </h2>
          <div className="section-divider" />

          <div className="about-grid">
            {/* Image */}
            <div className="about-img">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700"
                alt="About PEES"
              />
              <div className="about-img-accent" />
            </div>

            {/* Content */}
            <div>
              <p className="about-story">{about.story}</p>

              <div className="about-quote">
                <p>"{about.vision}"</p>
              </div>

              <p className="about-story" style={{ fontSize: ".85rem", color: "#666" }}>
                {about.mission}
              </p>

              <div className="about-stat">
                <div className="astat">
                  <div className="astat-n">10+</div>
                  <div className="astat-l">Years Experience</div>
                </div>
                <div className="astat">
                  <div className="astat-n">50+</div>
                  <div className="astat-l">Projects Done</div>
                </div>
                <div className="astat">
                  <div className="astat-n">100%</div>
                  <div className="astat-l">Client Satisfaction</div>
                </div>
                <div className="astat">
                  <div className="astat-n">4</div>
                  <div className="astat-l">Segments Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
