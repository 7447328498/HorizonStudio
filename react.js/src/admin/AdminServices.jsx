import { useState } from "react";
import Modal from "../components/Modal.jsx";
import { api } from "../api.js";

function ServiceModal({ editItem, onClose, onSave }) {
  const [form, setForm] = useState(
    editItem || { title: "", desc: "", icon: "🏗️" }
  );
  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  return (
    <Modal
      title={editItem ? "Edit Service" : "Add Service"}
      onClose={onClose}
      onSave={() => onSave(form)}
    >
      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Icon (emoji)</label>
          <input
            className="field-input"
            value={form.icon}
            onChange={update("icon")}
            placeholder="🏗️"
            style={{ fontSize: "1.2rem" }}
          />
        </div>
        <div className="field-group">
          <label className="field-label">Title *</label>
          <input className="field-input" value={form.title} onChange={update("title")} />
        </div>
      </div>
      <div className="field-group">
        <label className="field-label">Description</label>
        <textarea
          className="field-textarea"
          value={form.desc}
          onChange={update("desc")}
        />
      </div>
    </Modal>
  );
}

export default function AdminServices({ services, setData }) {
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const openAdd  = () => { setEditItem(null); setModal(true); };
  const openEdit = (s)  => { setEditItem(s);   setModal(true); };
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (form) => {
    if (!form.title) return;
    try {
      let savedService;
      if (editItem) {
        savedService = await api.updateService(editItem.id, form);
      } else {
        savedService = await api.createService(form);
      }
      setData((d) => ({
        ...d,
        services: editItem
          ? d.services.map((s) => (s.id === savedService.id ? savedService : s))
          : [...d.services, savedService],
      }));
      closeModal();
    } catch (err) {
      alert("Error saving service: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      await api.deleteService(id);
      setData((d) => ({ ...d, services: d.services.filter((s) => s.id !== id) }));
    } catch (err) {
      alert("Error deleting service: " + err.message);
    }
  };

  return (
    <div>
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Services ({services.length})</h2>
          <button className="add-btn" onClick={openAdd}>+ Add Service</button>
        </div>

        <table>
          <thead>
            <tr>
              <th style={{ width: "60px" }}>Icon</th>
              <th>Title</th>
              <th>Description</th>
              <th style={{ width: "120px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <td style={{ fontSize: "1.5rem" }}>{s.icon}</td>
                <td><strong>{s.title}</strong></td>
                <td style={{ fontSize: ".78rem", color: "#666", maxWidth: "320px" }}>
                  {s.desc}
                </td>
                <td>
                  <button className="action-btn" onClick={() => openEdit(s)}>Edit</button>
                  <button className="action-btn del" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <ServiceModal editItem={editItem} onClose={closeModal} onSave={handleSave} />
      )}
    </div>
  );
}
