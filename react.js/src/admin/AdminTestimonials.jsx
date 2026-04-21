import { useState } from "react";
import Modal from "../components/Modal.jsx";
import StarRating from "../components/StarRating.jsx";
import { api } from "../api.js";

function TestimonialModal({ editItem, onClose, onSave }) {
  const [form, setForm] = useState(
    editItem || { name: "", company: "", rating: 5, text: "" }
  );
  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  return (
    <Modal
      title={editItem ? "Edit Testimonial" : "Add Testimonial"}
      onClose={onClose}
      onSave={() => onSave(form)}
    >
      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Client Name *</label>
          <input className="field-input" value={form.name} onChange={update("name")} />
        </div>
        <div className="field-group">
          <label className="field-label">Company</label>
          <input className="field-input" value={form.company} onChange={update("company")} />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Rating</label>
        <StarRating
          value={form.rating}
          onChange={(v) => setForm({ ...form, rating: v })}
        />
      </div>

      <div className="field-group">
        <label className="field-label">Feedback *</label>
        <textarea
          className="field-textarea"
          style={{ minHeight: "120px" }}
          value={form.text}
          onChange={update("text")}
          placeholder="Client's feedback..."
        />
      </div>
    </Modal>
  );
}

export default function AdminTestimonials({ testimonials, setData }) {
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const openAdd  = () => { setEditItem(null); setModal(true); };
  const openEdit = (t)  => { setEditItem(t);   setModal(true); };
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (form) => {
    if (!form.name) return;
    try {
      let savedTestimonial;
      if (editItem) {
        savedTestimonial = await api.updateTestimonial(editItem.id, form);
      } else {
        savedTestimonial = await api.createTestimonial(form);
      }
      setData((d) => ({
        ...d,
        testimonials: editItem
          ? d.testimonials.map((t) => (t.id === savedTestimonial.id ? savedTestimonial : t))
          : [...d.testimonials, savedTestimonial],
      }));
      closeModal();
    } catch (err) {
      alert("Error saving testimonial: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      await api.deleteTestimonial(id);
      setData((d) => ({
        ...d,
        testimonials: d.testimonials.filter((t) => t.id !== id),
      }));
    } catch (err) {
      alert("Error deleting testimonial: " + err.message);
    }
  };

  return (
    <div>
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Testimonials ({testimonials.length})</h2>
          <button className="add-btn" onClick={openAdd}>+ Add Testimonial</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Company</th>
              <th>Rating</th>
              <th>Feedback</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map((t) => (
              <tr key={t.id}>
                <td><strong>{t.name}</strong></td>
                <td style={{ fontSize: ".8rem" }}>{t.company}</td>
                <td style={{ color: "#C9A84C", letterSpacing: "2px" }}>
                  {"★".repeat(t.rating)}
                </td>
                <td style={{ fontSize: ".78rem", color: "#666", maxWidth: "300px" }}>
                  {t.text.substring(0, 90)}...
                </td>
                <td>
                  <button className="action-btn" onClick={() => openEdit(t)}>Edit</button>
                  <button className="action-btn del" onClick={() => handleDelete(t.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <TestimonialModal editItem={editItem} onClose={closeModal} onSave={handleSave} />
      )}
    </div>
  );
}
