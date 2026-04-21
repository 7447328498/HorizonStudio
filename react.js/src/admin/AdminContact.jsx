import { useState } from "react";
import { api } from "../api.js";

export default function AdminContact({ contact, setData }) {
  const [saving, setSaving] = useState(false);

  const update = (field) => (e) =>
    setData((d) => ({ ...d, contact: { ...d.contact, [field]: e.target.value } }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        "contact.phone": contact.phone || "",
        "contact.email": contact.email || "",
        "contact.address": contact.address || "",
        "contact.mapLink": contact.mapLink || "",
      };
      await api.updateConfigAll(payload);
      alert("Contact information saved successfully!");
    } catch (err) {
      alert("Failed to save: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Contact Information</h2>
        <button className="add-btn" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div style={{ padding: "1.5rem", maxWidth: "640px" }}>
        <div className="field-group">
          <label className="field-label">Phone Number</label>
          <input
            className="field-input"
            value={contact.phone}
            onChange={update("phone")}
            placeholder="8010790030"
          />
        </div>

        <div className="field-group">
          <label className="field-label">Email Address</label>
          <input
            className="field-input"
            type="email"
            value={contact.email}
            onChange={update("email")}
            placeholder="horizonstudio369@gmail.com"
          />
        </div>

        <div className="field-group">
          <label className="field-label">Office Address</label>
          <textarea
            className="field-textarea"
            value={contact.address}
            onChange={update("address")}
            placeholder="Full address..."
          />
        </div>

        <div className="field-group">
          <label className="field-label">Google Maps Link</label>
          <input
            className="field-input"
            value={contact.mapLink}
            onChange={update("mapLink")}
            placeholder="https://maps.google.com/..."
          />
        </div>

        <div className="field-note">
          ✓ Click "Save Changes" to persist your updates to the server. The phone number is also used by the WhatsApp floating button on the
          public website.
        </div>

        {/* Preview card */}
        <div
          style={{
            marginTop: "2rem",
            padding: "1.5rem",
            background: "#F8F6F2",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              fontSize: ".7rem",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#999",
              marginBottom: "1rem",
            }}
          >
            Preview
          </div>
          <div style={{ fontSize: ".85rem", lineHeight: "2", color: "#555" }}>
            <div>📞 {contact.phone}</div>
            <div>✉️ {contact.email}</div>
            <div>📍 {contact.address}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
