import { useState } from "react";
import { api } from "../api.js";

const GOLD = "#C9A84C";

export default function AdminHero({ hero, homeVideo, setData }) {
  const [saving, setSaving] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const update = (field) => (e) =>
    setData((d) => ({ ...d, hero: { ...d.hero, [field]: e.target.value } }));

  const slideUrlsText = Array.isArray(hero.slideUrls) ? hero.slideUrls.join("\n") : "";

  const updateSlides = (e) => {
    const lines = e.target.value
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    setData((d) => ({ ...d, hero: { ...d.hero, slideUrls: lines } }));
  };

  const hv = homeVideo || { url: "", title: "", description: "" };
  const updateHomeVideo = (field) => (e) =>
    setData((d) => ({
      ...d,
      homeVideo: { ...(d.homeVideo || hv), [field]: e.target.value },
    }));

  const onHomeVideoFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingVideo(true);
    try {
      const res = await api.uploadHomeVideo(file);
      setData((d) => ({
        ...d,
        homeVideo: { ...(d.homeVideo || hv), url: res.url || "" },
      }));
      alert("Video uploaded to Cloudinary. Click Save Changes to publish it on the site.");
    } catch (err) {
      alert("Video upload failed: " + err.message);
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const slides = Array.isArray(hero.slideUrls) ? hero.slideUrls : [];
      const payload = {
        "hero.title": hero.title || "",
        "hero.subtitle": hero.subtitle || "",
        "hero.tagline": hero.tagline || "",
        "hero.slideUrls": JSON.stringify(slides),
        "homeVideo.url": hv.url || "",
        "homeVideo.title": hv.title || "",
        "homeVideo.description": hv.description || "",
      };
      await api.updateConfigAll(payload);
      alert("Homepage content saved successfully!");
    } catch (err) {
      alert("Failed to save: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Homepage Content</h2>
        <button className="add-btn" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div style={{ padding: "1.5rem" }}>
        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Hero Title</label>
            <input
              className="field-input"
              value={hero.title}
              onChange={update("title")}
              placeholder="Building Dreams,"
            />
          </div>
          <div className="field-group">
            <label className="field-label">Hero Subtitle (italic gold)</label>
            <input
              className="field-input"
              value={hero.subtitle}
              onChange={update("subtitle")}
              placeholder="Crafting Legacies"
            />
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Tagline (uppercase text below title)</label>
          <input
            className="field-input"
            value={hero.tagline}
            onChange={update("tagline")}
            placeholder="Pune's Premier Project Management Consultancy"
          />
        </div>

        <div className="field-group">
          <label className="field-label">Hero background slides (one image URL per line)</label>
          <textarea
            className="field-input"
            rows={5}
            value={slideUrlsText}
            onChange={updateSlides}
            placeholder="https://..."
            style={{ resize: "vertical", fontFamily: "monospace", fontSize: "0.85rem" }}
          />
        </div>

        {/* Live Preview */}
        <div
          style={{
            marginTop: "2rem",
            padding: "3rem 2rem",
            background: "#0a0a0a",
            textAlign: "center",
            border: "1px solid rgba(201,168,76,0.2)",
          }}
        >
          <div
            style={{
              fontSize: ".65rem",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: GOLD,
              marginBottom: "1rem",
            }}
          >
            Project Expert Engineering Services
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2.2rem",
              color: "#fff",
              lineHeight: 1.2,
            }}
          >
            {hero.title}{" "}
            <em style={{ fontStyle: "italic", color: GOLD }}>{hero.subtitle}</em>
          </div>
          <div
            style={{
              fontSize: ".75rem",
              color: "rgba(255,255,255,0.4)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginTop: "1rem",
            }}
          >
            {hero.tagline}
          </div>
        </div>

        <div className="field-note" style={{ marginTop: "1.5rem" }}>
          ✓ Click "Save Changes" to persist your updates to the server.
          The home hero cycles through these images as a full-screen background slider.
        </div>

        <hr
          style={{
            margin: "2.5rem 0",
            border: "none",
            borderTop: "1px solid rgba(201,168,76,0.25)",
          }}
        />

        <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: "0.5rem" }}>
          Featured video (below About)
        </h3>
        <p className="field-note" style={{ marginBottom: "1.25rem" }}>
          Shown on the home page directly under the About section. Upload an MP4/WebM to Cloudinary, or paste a
          YouTube/Vimeo link or any direct video URL.
        </p>

        <div className="field-group">
          <label className="field-label">Video URL</label>
          <input
            className="field-input"
            value={hv.url}
            onChange={updateHomeVideo("url")}
            placeholder="https://… (Cloudinary after upload, or YouTube/Vimeo)"
            style={{ fontFamily: "monospace", fontSize: "0.85rem" }}
          />
        </div>

        <div className="field-group">
          <label className="field-label">Upload video file (Cloudinary)</label>
          <input
            type="file"
            accept="video/*"
            onChange={onHomeVideoFile}
            disabled={uploadingVideo}
            style={{ fontSize: "0.9rem" }}
          />
          {uploadingVideo && <span style={{ marginLeft: "0.75rem", color: GOLD }}>Uploading…</span>}
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Section heading (optional)</label>
            <input
              className="field-input"
              value={hv.title}
              onChange={updateHomeVideo("title")}
              placeholder="See our work in motion"
            />
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Description (optional)</label>
          <textarea
            className="field-input"
            rows={4}
            value={hv.description}
            onChange={updateHomeVideo("description")}
            placeholder="Short paragraph shown above the video…"
            style={{ resize: "vertical" }}
          />
        </div>
      </div>
    </div>
  );
}
