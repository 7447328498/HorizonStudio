import React, { Suspense } from "react";
import { useOutletContext } from "react-router-dom";
import HeroSection from "./HeroSection.jsx";
import AboutSection from "./AboutSection.jsx";

const HomeVideoSection = React.lazy(() => import("./HomeVideoSection.jsx"));
const ServicesSection = React.lazy(() => import("./ServicesSection.jsx"));
const ProjectsSection = React.lazy(() => import("./ProjectsSection.jsx"));
const TestimonialsSection = React.lazy(() => import("./TestimonialsSection.jsx"));
const BlogSection = React.lazy(() => import("./BlogSection.jsx"));
const GallerySection = React.lazy(() => import("./GallerySection.jsx"));
const ContactSection = React.lazy(() => import("./ContactSection.jsx"));

export default function HomePage() {
  const { data, onNewInquiry } = useOutletContext();

  return (
    <>
      <HeroSection hero={data.hero} />
      <AboutSection about={data.about} />
      <Suspense
        fallback={
          <div style={{ padding: "4rem", textAlign: "center", background: "#0a0a0a", color: "#C9A84C" }}>
            Loading…
          </div>
        }
      >
        <HomeVideoSection homeVideo={data.homeVideo} />
        <ServicesSection services={data.services} />
        <ProjectsSection projects={data.projects} />
        <TestimonialsSection testimonials={data.testimonials} />
        <BlogSection blogs={data.blogs} />
        <GallerySection gallery={data.gallery} />
        <ContactSection contact={data.contact} onNewInquiry={onNewInquiry} />
      </Suspense>
    </>
  );
}
