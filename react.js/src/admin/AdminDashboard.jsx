export default function AdminDashboard({ data }) {
  const newInquiries = data.inquiries.filter((i) => !i.contacted).length;

  return (
    <div>
      {/* Stat Cards */}
      <div className="dash-grid">
        <div className="dash-card">
          <div className="dash-card-icon">🏗️</div>
          <div className="dash-card-num">{data.projects.length}</div>
          <div className="dash-card-label">Total Projects</div>
        </div>
        <div className="dash-card">
          <div className="dash-card-icon">📬</div>
          <div className="dash-card-num">{data.inquiries.length}</div>
          <div className="dash-card-label">Total Inquiries</div>
        </div>
        <div className="dash-card">
          <div className="dash-card-icon">📝</div>
          <div className="dash-card-num">{data.blogs.length}</div>
          <div className="dash-card-label">Blog Posts</div>
        </div>
        <div className="dash-card">
          <div className="dash-card-icon">⭐</div>
          <div className="dash-card-num">{data.testimonials.length}</div>
          <div className="dash-card-label">Testimonials</div>
        </div>
      </div>

      {/* New Inquiries Alert */}
      {newInquiries > 0 && (
        <div
          style={{
            padding: "1rem 1.5rem",
            background: "rgba(201,168,76,0.1)",
            border: "1px solid rgba(201,168,76,0.3)",
            marginBottom: "1.25rem",
            fontSize: ".85rem",
            color: "#8B6914",
          }}
        >
          🔔 You have <strong>{newInquiries}</strong> new unread{" "}
          {newInquiries === 1 ? "inquiry" : "inquiries"}.
        </div>
      )}

      {/* Recent Inquiries Table */}
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Recent Inquiries</h2>
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Message</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[...data.inquiries]
              .reverse()
              .slice(0, 8)
              .map((i) => (
                <tr key={i.id}>
                  <td>
                    <strong>{i.name}</strong>
                  </td>
                  <td>{i.phone}</td>
                  <td
                    style={{
                      maxWidth: "250px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {i.message}
                  </td>
                  <td>{i.date}</td>
                  <td>
                    <span
                      className={`badge ${
                        i.contacted ? "badge-green" : "badge-gold"
                      }`}
                    >
                      {i.contacted ? "Contacted" : "New"}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
