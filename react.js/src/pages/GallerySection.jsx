const styles = `
.gallery-section { background: #fff; padding: 6rem 4rem; }
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 3rem; }
.gal-item { overflow: hidden; position: relative; cursor: pointer; }
.gal-item img { width: 100%; height: 280px; object-fit: cover; transition: transform .6s; display: block; }
.gal-item:hover img { transform: scale(1.08); }
.gal-caption {
  position: absolute; bottom: 0; left: 0; right: 0;
  background: rgba(10,10,10,0.7); color: #fff; padding: .75rem 1rem;
  font-size: .8rem; letter-spacing: 1px;
  transform: translateY(100%); transition: transform .3s;
}
.gal-item:hover .gal-caption { transform: translateY(0); }

@media (max-width: 768px) {
  .gallery-section { padding: 4rem 1.5rem; }
  .gallery-grid { grid-template-columns: repeat(2, 1fr); }
}
`;

export default function GallerySection({ gallery }) {
  return (
    <>
      <style>{styles}</style>

      <section id="gallery" className="gallery-section">
        <div className="container">
          <div className="section-label">Visual Journey</div>
          <h2 className="section-title">
          <em>  Our Gallery</em>
          </h2>
          <div className="section-divider" />

           <div className="gallery-grid">
             {gallery.filter((g) => g.url).map((g) => (
               <div key={g.id} className="gal-item">
                 <img src={g.url} alt={g.caption} loading="lazy" />
                 <div className="gal-caption">{g.caption}</div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </>
  );
}
