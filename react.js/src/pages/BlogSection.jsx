import React from "react";
import { useNavigate } from "react-router-dom";

const GOLD = "#C9A84C";

const styles = `
.blog-section { background: #0a0a0a; padding: 6rem 4rem; }
.blog-section .section-title { color: #fff; }

.blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-top: 4rem; }
.blog-card {
  background: #161616; border: 1px solid rgba(255,255,255,0.06);
  overflow: hidden; transition: all .4s; cursor: pointer;
}
.blog-card:hover { border-color: ${GOLD}; transform: translateY(-4px); }
.blog-card img { width: 100%; height: 200px; object-fit: cover; display: block; }
.blog-body { padding: 1.5rem; }
.blog-tags { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: .75rem; }
.blog-tag {
  font-size: .6rem; letter-spacing: 2px; text-transform: uppercase;
  color: ${GOLD}; border: 1px solid rgba(201,168,76,0.3); padding: .2rem .6rem;
}
.blog-title {
  font-family: 'Playfair Display', serif; font-size: 1.1rem;
  color: #fff; font-weight: 400; line-height: 1.4; margin-bottom: .75rem;
}
.blog-date { font-size: .75rem; color: rgba(255,255,255,0.3); }
.blog-excerpt { font-size: .8rem; color: rgba(255,255,255,0.4); line-height: 1.7; margin-top: .5rem; }

@media (max-width: 768px) {
  .blog-section { padding: 4rem 1.5rem; }
  .blog-grid { grid-template-columns: 1fr; }
}
`;

export default function BlogSection({ blogs }) {
  const navigate = useNavigate();
  return (
    <>
      <style>{styles}</style>

      <section id="blog" className="blog-section">
        <div className="container">
          <div className="section-label">Insights</div>
          <h2 className="section-title">
           <em> Latest Articles</em>
          </h2>
          <div className="section-divider" />

            <div className="blog-grid">
              {blogs.map((b) => (
                <div 
                  key={b.id} 
                  className="blog-card"
                  onClick={() => navigate(`/blog/${b.id}`)}
                >
                  {b.image && <img src={b.image} alt={b.title} loading="lazy" />}
                  <div className="blog-body">
                    <div className="blog-tags">
                      {(b.tags ?? []).map((t) => (
                        <span key={t} className="blog-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="blog-title">{b.title}</div>
                    <div className="blog-date">{b.date}</div>
                    <div className="blog-excerpt">
                      {b.content
                        ? b.content.length > 100
                          ? `${b.content.slice(0, 100)}...`
                          : b.content
                        : ""}
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </section>
    </>
  );
}
