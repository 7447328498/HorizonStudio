import { useState } from "react";
import Modal from "../components/Modal.jsx";
import { api } from "../api.js";

const CATEGORIES = ["Residential", "Commercial", "Industrial", "Interior"];
const STATUSES = ["Ongoing", "Completed"];

function ProjectModal({ editItem, onClose, onSave }) {
  const [form, setForm] = useState(
    editItem || {
      name: "", client: "", category: "Residential", status: "Ongoing",
      location: "", area: "", desc: "", imageUrl: "",
    }
  );
  const [file, setFile] = useState(null);
  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  return (
    <Modal
      title={editItem ? "Edit Project" : "Add New Project"}
      onClose={onClose}
      onSave={() => onSave(form, file)}
    >
      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Project Name *</label>
          <input className="field-input" value={form.name} onChange={update("name")} />
        </div>
        <div className="field-group">
          <label className="field-label">Client</label>
          <input className="field-input" value={form.client} onChange={update("client")} />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Category</label>
          <select className="field-select" value={form.category} onChange={update("category")}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="field-group">
          <label className="field-label">Status</label>
          <select className="field-select" value={form.status} onChange={update("status")}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Location</label>
          <input className="field-input" value={form.location} onChange={update("location")} />
        </div>
        <div className="field-group">
          <label className="field-label">Area (sq.ft)</label>
          <input className="field-input" value={form.area} onChange={update("area")} />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Description</label>
        <textarea className="field-textarea" value={form.desc} onChange={update("desc")} />
      </div>

      <div className="field-group">
        <label className="field-label">Image URL (optional)</label>
        <input className="field-input" placeholder="https://..." value={form.imageUrl || ""} onChange={update("imageUrl")} />
        <br/>
        <label className="field-label" style={{marginTop:'0.5rem'}}>OR Upload New File (saved immediately after submit)</label>
        <input type="file" className="field-input" onChange={(e) => setFile(e.target.files[0])} />
      </div>

      {form.imageUrl && form.imageUrl.trim() !== "" && !file && (
        <img
          src={form.imageUrl}
          alt="preview"
          style={{ width: "100%", height: "150px", objectFit: "cover", marginTop: "1rem" }}
          onError={(e) => (e.target.style.display = "none")}
        />
      )}
    </Modal>
  );
}

export default function AdminProjects({ projects, setData }) {
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");

  const openAdd  = () => { setEditItem(null); setModal(true); };
  const openEdit = (p)  => { setEditItem(p);   setModal(true); };
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (form, file) => {
    if (!form.name) return;
    try {
      let savedProject;
      if (editItem) {
        savedProject = await api.updateProject(editItem.id, form);
      } else {
        savedProject = await api.createProject(form);
      }

      if (file && savedProject && savedProject.id) {
        // Upload image
        const uploadRes = await api.uploadProjectImage(savedProject.id, file);
        if(uploadRes.url) {
          savedProject.imageUrl = uploadRes.url;
        }
      }

      setData((d) => ({
        ...d,
        projects: editItem
          ? d.projects.map((p) => (p.id === savedProject.id ? savedProject : p))
          : [...d.projects, savedProject],
      }));
      closeModal();
    } catch (err) {
      alert("Error saving project: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.deleteProject(id);
      setData((d) => ({ ...d, projects: d.projects.filter((p) => p.id !== id) }));
    } catch (err) {
      alert("Error deleting project: " + err.message);
    }
  };

  const filtered = projects
    .filter((p) => filterCat === "All" || p.category === filterCat)
    .filter(
      (p) =>
        p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.location?.toLowerCase().includes(search.toLowerCase()) ||
        p.client?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        <input
          className="field-input"
          style={{ flex: 1, minWidth: "200px" }}
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="field-select"
          style={{ width: "180px" }}
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
        >
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Projects ({filtered.length})</h2>
          <button className="add-btn" onClick={openAdd}>+ Add Project</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Location</th>
              <th>Area</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>{p.name}</strong>
                  {p.client && (
                    <div style={{ fontSize: ".75rem", color: "#999" }}>{p.client}</div>
                  )}
                </td>
                <td><span className="badge badge-gray">{p.category}</span></td>
                <td style={{ fontSize: ".8rem" }}>{p.location}</td>
                <td style={{ fontSize: ".8rem" }}>{p.area}</td>
                <td>
                  <span className={`badge ${p.status === "Completed" ? "badge-green" : "badge-gold"}`}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <button className="action-btn" onClick={() => openEdit(p)}>Edit</button>
                  <button className="action-btn del" onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", color: "#999", padding: "2rem" }}>
                  No projects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <ProjectModal editItem={editItem} onClose={closeModal} onSave={handleSave} />
      )}
    </div>
  );
}
