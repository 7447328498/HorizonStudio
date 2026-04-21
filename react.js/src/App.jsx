import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { initialData } from "./data/initialData.js";
import { api } from "./api.js";
import PublicLayout from "./layouts/PublicLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminPanel from "./admin/AdminPanel.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import "./styles/global.css";
import "./styles/admin.css";

/**
 * Public site: `/`, `/about`, `/projects`, `/services`, `/blog`, `/blog/:id`, `/gallery`, `/contact`
 * Staff: `/admin` (login if needed, otherwise dashboard).
 */
function AdminEntry({ data, setData }) {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(() => !!localStorage.getItem("token"));

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }
  return (
    <AdminPanel
      data={data}
      setData={setData}
      onExit={() => navigate("/", { replace: true })}
      onLogout={() => {
        localStorage.removeItem("token");
        setAuthed(false);
        navigate("/", { replace: true });
      }}
    />
  );
}

function AppShell() {
  const navigate = useNavigate();
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const tokenExisted = !!localStorage.getItem("token");
        const [
          configRes,
          projectsRes,
          servicesRes,
          testimonialsRes,
          galleryRes,
          blogsRes,
          inquiriesRes,
        ] = await Promise.all([
          api.getConfig().catch(() => null),
          api.getProjects().catch(() => null),
          api.getServices().catch(() => null),
          api.getTestimonials().catch(() => null),
          api.getGallery().catch(() => null),
          api.getBlogs().catch(() => null),
          tokenExisted ? api.getInquiries().catch(() => null) : Promise.resolve(null),
        ]);

        if (tokenExisted && !localStorage.getItem("token")) {
          navigate("/", { replace: true });
        }

        const newHero = { ...initialData.hero };
        const newHomeVideo = { ...initialData.homeVideo };
        const newAbout = { ...initialData.about };
        const newContact = { ...initialData.contact };

        if (configRes) {
          Object.keys(configRes).forEach((key) => {
            if (key.startsWith("hero.")) {
              const field = key.slice("hero.".length);
              let val = configRes[key];
              if (field === "slideUrls" && typeof val === "string") {
                try {
                  const parsed = JSON.parse(val);
                  val = Array.isArray(parsed) ? parsed : initialData.hero.slideUrls;
                } catch {
                  val = initialData.hero.slideUrls;
                }
              }
              newHero[field] = val;
            } else if (key.startsWith("homeVideo.")) {
              newHomeVideo[key.slice("homeVideo.".length)] = configRes[key] ?? "";
            } else if (key.startsWith("about.")) newAbout[key.split(".")[1]] = configRes[key];
            else if (key.startsWith("contact.")) newContact[key.split(".")[1]] = configRes[key];
          });
        }

        setData({
          hero: newHero,
          homeVideo: newHomeVideo,
          about: newAbout,
          contact: newContact,
          projects: projectsRes || initialData.projects,
          services: servicesRes || initialData.services,
          testimonials: testimonialsRes || initialData.testimonials,
          gallery: galleryRes || initialData.gallery,
          blogs: blogsRes || initialData.blogs,
          inquiries: inquiriesRes || initialData.inquiries,
        });
      } catch (err) {
        console.error("Failed to load initial backend data", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [navigate]);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          height: "100vh",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0a0a0a",
          color: "#C9A84C",
        }}
      >
        <h2>Loading HorizonStudio...</h2>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<PublicLayout data={data} setData={setData} />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:id" element={<BlogDetail />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
      <Route path="/admin" element={<AdminEntry data={data} setData={setData} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
