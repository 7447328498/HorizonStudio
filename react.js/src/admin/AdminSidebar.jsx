const NAV_ITEMS = [
  { key: "dashboard",    icon: "📊", label: "Dashboard" },
  { key: "projects",     icon: "🏗️", label: "Manage Projects" },
  { key: "services",     icon: "⚙️", label: "Manage Services" },
  { key: "hero",         icon: "🖼️", label: "Homepage Content" },
  { key: "about",        icon: "👤", label: "About Page" },
  { key: "testimonials", icon: "💬", label: "Testimonials" },
  { key: "gallery",      icon: "🖼️", label: "Gallery" },
  { key: "blog",         icon: "📝", label: "Blog / SEO" },
  { key: "contact",      icon: "📞", label: "Contact Info" },
  { key: "inquiries",    icon: "📬", label: "Inquiries" },
];

export { NAV_ITEMS };

export default function AdminSidebar({ activeSection, onNavigate, onLogout }) {
  return (
    <aside className="admin-sidebar">
      <div className="admin-logo">
        <h2>
        <span>  HorizonStudio</span>
        </h2>
        <p>Admin Panel</p>
      </div>

      <nav className="admin-nav">
        {NAV_ITEMS.map((item) => (
          <div
            key={item.key}
            className={`admin-nav-item${
              activeSection === item.key ? " active" : ""
            }`}
            onClick={() => onNavigate(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      <div className="admin-logout">
        <button onClick={onLogout}>Logout</button>
      </div>
    </aside>
  );
}
