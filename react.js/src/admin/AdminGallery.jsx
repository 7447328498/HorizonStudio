import { useState } from "react";
import Modal from "../components/Modal.jsx";
import { api } from "../api.js";

function GalleryModal({ editItem, onClose, onSave }) {
  const [form, setForm] = useState(editItem || { url: "", caption: "" });
  const [file, setFile] = useState(null);
  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  return (
    <Modal
      title={editItem ? "Edit Gallery Item" : "Add Image"}
      onClose={onClose}
      onSave={() => onSave(form, file)}
    >
      <div className="field-group">
        <label className="field-label">Image URL {file ? "(disabled)" : "*"}</label>
        <input
          className="field-input"
          value={form.url}
          onChange={update("url")}
          placeholder="https://images.unsplash.com/..."
          disabled={!!file}
        />
        <br/>
        {!editItem && (
          <>
            <label className="field-label" style={{marginTop:'0.5rem'}}>OR Upload New File</label>
            <input type="file" className="field-input" onChange={(e) => {
              setFile(e.target.files[0]);
            }} />
          </>
        )}
      </div>
      <div className="field-group">
        <label className="field-label">Caption</label>
        <input
          className="field-input"
          value={form.caption}
          onChange={update("caption")}
          placeholder="e.g. Shreeja Serene"
        />
      </div>
      {form.url && !file && (
        <img
          src={form.url}
          alt="preview"
          style={{ width: "100%", height: "180px", objectFit: "cover", marginTop: "1rem" }}
          onError={(e) => (e.target.style.display = "none")}
        />
      )}
    </Modal>
  );
}

export default function AdminGallery({ gallery, setData }) {
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const openAdd  = () => { setEditItem(null); setModal(true); };
  const openEdit = (g)  => { setEditItem(g);   setModal(true); };
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (form, file) => {
    if (!form.url && !file && !editItem) return;
    try {
      let savedItem;
      if (editItem) {
        const res = await fetch(`/api/gallery/${editItem.id}`, {
          method: 'PATCH',
          headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`, 'Content-Type': 'application/json'},
          body: JSON.stringify({caption: form.caption})
        });
        const data = await res.json();
        if(!res.ok) throw new Error(data.message);
        savedItem = data.data;
      } else {
        if(file) {
          savedItem = await api.uploadGalleryImage(file, form.caption);
        } else {
          const res = await fetch('/api/gallery', {
            method: 'POST',
            headers: {'Authorization': `Bearer ${localStorage.getItem('token')}`, 'Content-Type': 'application/json'},
            body: JSON.stringify({url: form.url, caption: form.caption})
          });
          const data = await res.json();
          if(!res.ok) throw new Error(data.message);
          savedItem = data.data;
        }
      }
      
      setData((d) => ({
        ...d,
        gallery: editItem
          ? d.gallery.map((g) => (g.id === savedItem.id ? savedItem : g))
          : [...d.gallery, savedItem],
      }));
      closeModal();
    } catch(err) {
      alert("Error saving: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.deleteGallery(id);
      setData((d) => ({ ...d, gallery: d.gallery.filter((g) => g.id !== id) }));
    } catch(err) {
      alert("Error deleting: " + err.message);
    }
  };

  return (
    <div>
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Gallery ({gallery.length} items)</h2>
          <button className="add-btn" onClick={openAdd}>+ Add Image</button>
        </div>

        <div className="admin-gallery-grid">
          {gallery.filter((g) => g.url).map((g) => (
            <div key={g.id} className="admin-gallery-item">
              <img src={g.url || null} alt={g.caption || ''} />
              <div className="admin-gallery-item-footer">
                <span className="admin-gallery-item-caption">{g.caption}</span>
                <div>
                  <button className="action-btn" onClick={() => openEdit(g)}>Edit</button>
                  <button className="action-btn del" onClick={() => handleDelete(g.id)}>×</button>
                </div>
              </div>
            </div>
          ))}

          {gallery.length === 0 && (
            <div
              style={{
                gridColumn: "1/-1",
                padding: "3rem",
                textAlign: "center",
                color: "#999",
              }}
            >
              No images yet. Click "+ Add Image" to get started.
            </div>
          )}
        </div>
      </div>

      {modal && (
        <GalleryModal editItem={editItem} onClose={closeModal} onSave={handleSave} />
      )}
    </div>
  );
}
