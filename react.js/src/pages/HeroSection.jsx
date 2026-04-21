import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const GOLD = "#C9A84C";

const FALLBACK_SLIDES = [
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80",
];

const styles = `
.hero {
  height: 100vh; display: flex; align-items: center; justify-content: center;
  text-align: center; position: relative; overflow: hidden; background: #0a0a0a;
}
.hero-slides {
  position: absolute; inset: 0;
}
.hero-slide {
  position: absolute; inset: 0;
  background-size: cover; background-position: center;
  opacity: 0; transition: opacity 1.4s ease-in-out;
  pointer-events: none;
}
.hero-slide.is-active { opacity: .25; }
@media (prefers-reduced-motion: reduce) {
  .hero-slide { transition: opacity 0.01ms; }
}
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 100%);
  z-index: 1;
}
.hero-content { position: relative; z-index: 2; }
.hero-label {
  font-size: .75rem; letter-spacing: 4px; text-transform: uppercase;
  color: ${GOLD}; margin-bottom: 1.5rem;
}
.hero-title {
  font-family: 'Playfair Display', serif; font-size: 5.5rem;
  line-height: 1.05; color: #fff; font-weight: 400;
}
.hero-title em { font-style: italic; color: ${GOLD}; }
.hero-tagline {
  font-size: 1rem; color: rgba(255,255,255,0.6); margin: 1.5rem 0 2.5rem;
  letter-spacing: 2px; text-transform: uppercase; font-weight: 300;
}
.hero-btns { display: flex; gap: 1rem; justify-content: center; }

.hero-slider-ui {
  position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
  z-index: 3; display: flex; align-items: center; gap: 1rem;
}
.hero-slider-dot {
  width: 8px; height: 8px; border-radius: 50%; border: 1px solid rgba(201,168,76,0.5);
  background: transparent; padding: 0; cursor: pointer;
  transition: background 0.25s, transform 0.25s;
}
.hero-slider-dot.is-on {
  background: ${GOLD}; border-color: ${GOLD}; transform: scale(1.15);
}
.hero-slider-arrow {
  position: absolute; top: 50%; transform: translateY(-50%); z-index: 3;
  width: 44px; height: 44px; border-radius: 50%;
  border: 1px solid rgba(201,168,76,0.35); background: rgba(10,10,10,0.45);
  color: ${GOLD}; font-size: 1.25rem; line-height: 1; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.2s, border-color 0.2s;
}
.hero-slider-arrow:hover {
  background: rgba(201,168,76,0.15); border-color: rgba(201,168,76,0.6);
}
.hero-slider-arrow.prev { left: 1rem; }
.hero-slider-arrow.next { right: 1rem; }

.stats-bar {
  background: #0a0a0a; padding: 2.5rem 4rem;
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;
  border-top: 1px solid rgba(201,168,76,0.2);
}
.stat-item { text-align: center; }
.stat-num { font-family: 'Playfair Display', serif; font-size: 2.5rem; color: ${GOLD}; font-weight: 700; }
.stat-label { font-size: .75rem; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.5); margin-top: .25rem; }

@media (max-width: 768px) {
  .hero-title { font-size: 2.8rem; }
  .stats-bar { grid-template-columns: 1fr; padding: 2rem 1.5rem; }
  .hero-slider-arrow { width: 38px; height: 38px; font-size: 1rem; }
  .hero-slider-arrow.prev { left: 0.5rem; }
  .hero-slider-arrow.next { right: 0.5rem; }
}
`;

function HeroBackdropSlider({ slides }) {
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (delta) => {
      setIndex((i) => {
        const n = slides.length;
        if (n === 0) return 0;
        return (i + delta + n) % n;
      });
    },
    [slides.length]
  );

  useEffect(() => {
    if (slides.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => go(1), 6500);
    return () => clearInterval(id);
  }, [slides.length, go]);

  return (
    <>
      <div className="hero-slides" aria-hidden="true">
        {slides.map((url, i) => (
          <div
            key={`${url}-${i}`}
            className={`hero-slide${i === index ? " is-active" : ""}`}
            style={{ backgroundImage: `url('${url}')` }}
          />
        ))}
      </div>
      <div className="hero-overlay" />

      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="hero-slider-arrow prev"
            onClick={() => go(-1)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            type="button"
            className="hero-slider-arrow next"
            onClick={() => go(1)}
            aria-label="Next slide"
          >
            ›
          </button>
          <div className="hero-slider-ui" role="tablist" aria-label="Hero image slides">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`hero-slider-dot${i === index ? " is-on" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1} of ${slides.length}`}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function HeroSection({ hero }) {
  const navigate = useNavigate();
  const location = useLocation();
  const slides = useMemo(() => {
    const urls = Array.isArray(hero.slideUrls) ? hero.slideUrls : [];
    const cleaned = urls.map((u) => (typeof u === "string" ? u.trim() : "")).filter(Boolean);
    return cleaned.length ? cleaned : FALLBACK_SLIDES;
  }, [hero.slideUrls]);

  const slideKey = slides.join("|");

  return (
    <>
      <style>{styles}</style>

      <section id="home" className="hero" aria-roledescription="carousel">
        <HeroBackdropSlider key={slideKey} slides={slides} />

        <div className="hero-content">
          <div className="hero-label">Project Expert Engineering Services</div>
          <h1 className="hero-title">
            {hero.title}
            <br />
            <em>{hero.subtitle}</em>
          </h1>
          <p className="hero-tagline">{hero.tagline}</p>
          <div className="hero-btns">
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                if (location.pathname === "/") scrollToSection("projects");
                else navigate("/projects");
              }}
            >
              View Portfolio
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                if (location.pathname === "/") scrollToSection("contact");
                else navigate("/contact");
              }}
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-num">3+</div>
          <div className="stat-label">Live Projects</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">2.50L</div>
          <div className="stat-label">Sq.Ft Managed</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">100%</div>
          <div className="stat-label">No Compromise</div>
        </div>
      </div>
    </>
  );
}
