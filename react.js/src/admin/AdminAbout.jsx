import { useState } from "react";
import { api } from "../api.js";

export default function AdminAbout({ about, setData }) {
  const [saving, setSaving] = useState(false);

  const update = (field) => (e) =>
    setData((d) => ({ ...d, about: { ...d.about, [field]: e.target.value } }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        "about.founder": about.founder || "",
        "about.founderRole": about.founderRole || "",
        "about.story": about.story || "",
        "about.vision": about.vision || "",
        "about.mission": about.mission || "",
      };
      await api.updateConfigAll(payload);
      alert("About page content saved successfully!");
    } catch (err) {
      alert("Failed to save: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>About Page</h2>
        <button className="add-btn" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div style={{ padding: "1.5rem", maxWidth: "800px" }}>
        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Founder Name</label>
            <input
              className="field-input"
              value={about.founder}
              onChange={update("founder")}
            />
          </div>
          <div className="field-group">
            <label className="field-label">Founder Role / Title</label>
            <input
              className="field-input"
              value={about.founderRole}
              onChange={update("founderRole")}
            />
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Company Story</label>
          <textarea
            className="field-textarea"
            style={{ minHeight: "120px" }}
            value={about.story}
            onChange={update("story")}
          />
        </div>

        <div className="field-group">
          <label className="field-label">Vision Statement</label>
          <textarea
            className="field-textarea"
            style={{ minHeight: "100px" }}
            value={about.vision}
            onChange={update("vision")}
          />
        </div>

        <div className="field-group">
          <label className="field-label">Mission Statement</label>
          <textarea
            className="field-textarea"
            style={{ minHeight: "100px" }}
            value={about.mission}
            onChange={update("mission")}
          />
        </div>

        <div className="field-note">
          ✓ Click "Save Changes" to persist your updates to the server. The vision statement is displayed as a block-quote on the About
          section of the website.
        </div>
      </div>
    </div>
  );
}
