import { useState } from "react";
import { PROJECT_IMAGES } from "../data/initialData.js";

const GOLD = "#C9A84C";

const styles = `
.projects-section { background: #0a0a0a; padding: 6rem 4rem; }
.projects-section .section-title { color: #fff; }

.proj-filter { display: flex; gap: 1rem; margin: 2rem 0 3rem; flex-wrap: wrap; }
.filter-btn {
  background: transparent; border: 1px solid rgba(255,255,255,0.2);
  color: rgba(255,255,255,0.6); padding: .5rem 1.5rem; font-size: .75rem;
  letter-spacing: 2px; text-transform: uppercase; cursor: pointer;
  transition: all .3s; font-family: 'DM Sans', sans-serif;
}
.filter-btn.active, .filter-btn:hover { border-color: ${GOLD}; color: ${GOLD}; }

.projects-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }

.proj-card { position: relative; overflow: hidden; cursor: pointer; }
.proj-card img { width: 100%; height: 280px; object-fit: cover; transition: transform .6s; display: block; }
.proj-card:hover img { transform: scale(1.05); }

.proj-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 60%);
  display: flex; flex-direction: column; justify-content: flex-end; padding: 1.5rem;
}
.proj-cat { font-size: .65rem; letter-spacing: 3px; text-transform: uppercase; color: ${GOLD}; margin-bottom: .5rem; }
.proj-name { font-family: 'Playfair Display', serif; font-size: 1.2rem; color: #fff; font-weight: 400; }
.proj-loc { font-size: .75rem; color: rgba(255,255,255,0.5); margin-top: .25rem; }
.proj-area { font-size: .75rem; color: rgba(201,168,76,0.8); margin-top: .5rem; }
.proj-client { font-size: .75rem; color: rgba(255,255,255,0.35); margin-top: .2rem; }

.proj-status {
  position: absolute; top: 1rem; right: 1rem;
  font-size: .65rem; letter-spacing: 2px; text-transform: uppercase;
  padding: .3rem .75rem; background: ${GOLD}; color: #000; font-weight: 500;
}
.proj-status.ongoing { background: #2a6a2a; color: #fff; }

@media (max-width: 768px) {
  .projects-section { padding: 4rem 1.5rem; }
  .projects-grid { grid-template-columns: 1fr; }
}
`;

const FILTERS = ["All", "Residential", "Commercial", "Industrial"];

export default function ProjectsSection({ projects }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <style>{styles}</style>

      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-label">Our Work</div>
          <h2 className="section-title">
          <em>Turnkey Featured Projects</em>
          </h2>
          <div className="section-divider" />

          {/* Filter Buttons */}
          <div className="proj-filter">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-btn${activeFilter === f ? " active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="projects-grid">
            {filtered.map((p, i) => (
              <div key={p.id} className="proj-card">
                <img
                  src={p.imageUrl || PROJECT_IMAGES[i % PROJECT_IMAGES.length]}
                  alt={p.name}
                  loading="lazy"
                />
                <div className="proj-overlay">
                  <div className="proj-cat">{p.category}</div>
                  <div className="proj-name">{p.name}</div>
                  <div className="proj-loc">📍 {p.location}</div>
                  <div className="proj-area">{p.area}</div>
                  {p.client && (
                    <div className="proj-client">By {p.client}</div>
                  )}
                </div>
                <div
                  className={`proj-status${
                    p.status === "Ongoing" ? " ongoing" : ""
                  }`}
                >
                  {p.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
