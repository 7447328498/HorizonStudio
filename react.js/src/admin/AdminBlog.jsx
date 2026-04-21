import { useEffect, useState } from "react";
import Modal from "../components/Modal.jsx";
import { api } from "../api.js";

function BlogModal({ editItem, onClose, onSave }) {
  const [form, setForm] = useState(
    editItem
      ? {
          ...editItem,
          tags: Array.isArray(editItem.tags)
            ? editItem.tags.join(", ")
            : editItem.tags,
        }
      : {
          title: "",
          content: "",
          tags: "",
          image: "",
          date: new Date().toISOString().split("T")[0],
        }
  );
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);

  useEffect(() => {
    if (!file) {
      setFilePreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setFilePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  return (
    <Modal
      title={editItem ? "Edit Blog Post" : "New Blog Post"}
      onClose={onClose}
      onSave={() => onSave(form, file)}
    >
      <div className="field-group">
        <label className="field-label">Title *</label>
        <input className="field-input" value={form.title} onChange={update("title")} />
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Tags (comma separated)</label>
          <input
            className="field-input"
            value={form.tags}
            onChange={update("tags")}
            placeholder="Construction, Design, Quality"
          />
        </div>
        <div className="field-group">
          <label className="field-label">Publish Date</label>
          <input
            type="date"
            className="field-input"
            value={form.date}
            onChange={update("date")}
          />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Featured Image URL {file ? "(disabled)" : ""}</label>
        <input
          className="field-input"
          value={form.image}
          onChange={update("image")}
          placeholder="https://..."
          disabled={!!file}
        />
        <label className="field-label" style={{ marginTop: "0.5rem" }}>
          Or choose file
        </label>
        <input
          type="file"
          accept="image/*"
          className="field-input"
          onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            setFile(f);
          }}
        />
      </div>

      {(filePreview || (form.image && !file)) && (
        <img
          src={filePreview || form.image}
          alt="preview"
          style={{ width: "100%", height: "140px", objectFit: "cover", marginBottom: "1rem" }}
          onError={(e) => (e.target.style.display = "none")}
        />
      )}

      <div className="field-group">
        <label className="field-label">Content</label>
        <textarea
          className="field-textarea"
          style={{ minHeight: "160px" }}
          value={form.content}
          onChange={update("content")}
          placeholder="Write your blog post content here..."
        />
      </div>
    </Modal>
  );
}

export default function AdminBlog({ blogs, setData }) {
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const openAdd  = () => { setEditItem(null); setModal(true); };
  const openEdit = (b)  => { setEditItem(b);   setModal(true); };
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (form, file) => {
    if (!form.title) return;
    const tags = typeof form.tags === "string"
      ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : form.tags;

    let image = form.image;
    try {
      if (file) {
        const uploaded = await api.uploadBlogImage(file);
        image = uploaded.url;
      }
    } catch (err) {
      alert("Error uploading image: " + err.message);
      return;
    }

    const payload = {
      ...form,
      tags,
      image,
      date: form.date || new Date().toISOString().split("T")[0],
    };

    try {
      let savedBlog;
      if (editItem) {
        savedBlog = await api.updateBlog(editItem.id, payload);
      } else {
        savedBlog = await api.createBlog(payload);
      }
      
      setData((d) => ({
        ...d,
        blogs: editItem
          ? d.blogs.map((b) => (b.id === savedBlog.id ? savedBlog : b))
          : [...d.blogs, savedBlog],
      }));
      closeModal();
    } catch(err) {
      alert("Error saving blog: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.deleteBlog(id);
      setData((d) => ({ ...d, blogs: d.blogs.filter((b) => b.id !== id) }));
    } catch(err) {
      alert("Error deleting blog: " + err.message);
    }
  };

  return (
    <div>
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Blog Posts ({blogs.length})</h2>
          <button className="add-btn" onClick={openAdd}>+ New Post</button>
        </div>

        <table>
          <thead>
            <tr>
              <th style={{ width: "80px" }}>Image</th>
              <th>Title</th>
              <th>Tags</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((b) => (
              <tr key={b.id}>
                <td>
                  {b.image && (
                    <img
                      src={b.image}
                      alt={b.title}
                      style={{ width: "60px", height: "45px", objectFit: "cover" }}
                    />
                  )}
                </td>
                <td>
                  <strong style={{ fontSize: ".85rem" }}>{b.title}</strong>
                </td>
                <td>
                  {b.tags.map((t) => (
                    <span
                      key={t}
                      className="badge badge-gold"
                      style={{ marginRight: ".25rem", fontSize: ".6rem" }}
                    >
                      {t}
                    </span>
                  ))}
                </td>
                <td style={{ fontSize: ".8rem" }}>{b.date}</td>
                <td>
                  <button className="action-btn" onClick={() => openEdit(b)}>Edit</button>
                  <button className="action-btn del" onClick={() => handleDelete(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", color: "#999", padding: "2rem" }}>
                  No blog posts yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <BlogModal editItem={editItem} onClose={closeModal} onSave={handleSave} />
      )}
    </div>
  );
}
