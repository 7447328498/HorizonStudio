import { api } from "../api.js";

export default function AdminInquiries({ inquiries, setData }) {
  const markContacted = async (id) => {
    try {
      const inquiryToUpdate = inquiries.find(i => i.id === id);
      if(!inquiryToUpdate) return;
      const updated = await api.updateInquiry(id, { ...inquiryToUpdate, contacted: true });
      setData((d) => ({
        ...d,
        inquiries: d.inquiries.map((i) =>
          i.id === id ? updated : i
        ),
      }));
    } catch(err) {
      alert("Error updating inquiry: " + err.message);
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.deleteInquiry(id);
      setData((d) => ({
        ...d,
        inquiries: d.inquiries.filter((i) => i.id !== id),
      }));
    } catch(err) {
      alert("Error deleting inquiry: " + err.message);
    }
  };

  const newCount = inquiries.filter((i) => !i.contacted).length;
  const sorted = [...inquiries].reverse();

  return (
    <div>
      {/* Summary Row */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", alignItems: "center" }}>
        <span className="badge badge-gold">{newCount} New</span>
        <span className="badge badge-green">
          {inquiries.length - newCount} Contacted
        </span>
        <span style={{ fontSize: ".75rem", color: "#999" }}>
          Total: {inquiries.length} inquiries
        </span>
      </div>

      {sorted.length === 0 ? (
        <div className="inq-empty">No inquiries yet. They will appear here when visitors submit the contact form.</div>
      ) : (
        sorted.map((i) => (
          <div key={i.id} className="inquiry-card">
            <div className="inq-header">
              <div>
                <span className="inq-name">{i.name}</span>
                <span
                  className={`badge ${i.contacted ? "badge-green" : "badge-gold"}`}
                  style={{ marginLeft: ".75rem" }}
                >
                  {i.contacted ? "Contacted" : "New"}
                </span>
              </div>
              <div style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
                <span className="inq-date">{i.date}</span>
                <button
                  className="action-btn del"
                  onClick={() => deleteInquiry(i.id)}
                  style={{ marginRight: 0 }}
                >
                  Delete
                </button>
              </div>
            </div>

            <p className="inq-msg">{i.message}</p>

            <div className="inq-contacts">
              <span>📞 {i.phone}</span>
              {i.email && <span>✉️ {i.email}</span>}
            </div>

            {!i.contacted && (
              <div style={{ marginTop: "1rem" }}>
                <button className="action-btn" onClick={() => markContacted(i.id)}>
                  ✓ Mark as Contacted
                </button>
                <a
                  href={`tel:${i.phone}`}
                  style={{
                    display: "inline-block",
                    padding: ".3rem .7rem",
                    border: "1px solid rgba(0,0,0,0.1)",
                    fontSize: ".7rem",
                    textDecoration: "none",
                    color: "#333",
                    marginRight: ".35rem",
                  }}
                >
                  📞 Call
                </a>
                {i.email && (
                  <a
                    href={`mailto:${i.email}`}
                    style={{
                      display: "inline-block",
                      padding: ".3rem .7rem",
                      border: "1px solid rgba(0,0,0,0.1)",
                      fontSize: ".7rem",
                      textDecoration: "none",
                      color: "#333",
                    }}
                  >
                    ✉️ Email
                  </a>
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
