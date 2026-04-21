import React from "react";
import { useNavigate, useParams, useOutletContext } from "react-router-dom";

const GOLD = "#C9A84C";

const styles = `
.blog-detail { background: #0a0a0a; min-height: 70vh; padding: 7.5rem 4rem 6rem; color: #fff; }
.blog-detail .blog-title { font-family: 'Playfair Display', serif; font-size: 2.5rem; color: #fff; margin-bottom: 1.5rem; }
.blog-detail .blog-image { width: 100%; height: 400px; object-fit: cover; border-radius: 8px; margin-bottom: 2rem; }
.blog-detail .blog-tags { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: 1.5rem; }
.blog-detail .blog-tag { font-size: .8rem; letter-spacing: 1px; text-transform: uppercase; color: ${GOLD}; border: 1px solid rgba(201,168,76,0.3); padding: .3rem .8rem; }
.blog-detail .blog-date { font-size: 1rem; color: rgba(255,255,255,0.4); margin-bottom: 1.5rem; }
.blog-detail .blog-content { font-size: 1.1rem; line-height: 1.8; color: rgba(255,255,255,0.9); margin-bottom: 2rem; }
.blog-detail .back-btn { background: transparent; border: 1px solid ${GOLD}; color: ${GOLD}; padding: .75rem 1.5rem; border-radius: 4px; cursor: pointer; transition: all .3s; }
.blog-detail .back-btn:hover { background: ${GOLD}; color: #0a0a0a; }

@media (max-width: 768px) {
  .blog-detail { padding: 6.5rem 1.5rem 4rem; }
  .blog-detail .blog-title { font-size: 2rem; }
  .blog-detail .blog-image { height: 250px; }
}
`;

export default function BlogDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useOutletContext();
  const blogs = data?.blogs ?? [];

  const blog = blogs.find((b) => String(b.id) === String(id));
  
  // Handle case where blog is not found
  if (!blog) {
    return (
      <div>
        <style>{styles}</style>
        <div className="blog-detail">
          <div>
            <button type="button" className="back-btn" onClick={() => navigate("/blog")}>
              ← Back
            </button>
            <h1>Blog Not Found</h1>
            <p>The requested blog post could not be found.</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <style>{styles}</style>
      <div className="blog-detail">
        <div>
          <button type="button" className="back-btn" onClick={() => navigate("/blog")}>
            ← Back to Blogs
          </button>
          
          {blog.image && <img src={blog.image} alt={blog.title} className="blog-image" loading="lazy" />}
          
          <div className="blog-title">{blog.title}</div>
          
          <div className="blog-tags">
            {(blog.tags ?? []).map((tag) => (
              <span key={tag} className="blog-tag">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="blog-date">{blog.date}</div>
          
          <div className="blog-content">
            {blog.content}
          </div>
        </div>
      </div>
    </div>
  );
}