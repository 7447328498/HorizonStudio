import React, { Suspense } from "react";
import { useOutletContext } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";

const ProjectsSection = React.lazy(() => import("./ProjectsSection.jsx"));

export default function ProjectsPage() {
  const { data } = useOutletContext();

  return (
    <>
      <PageHero
        variant="slate"
        label="Portfolio"
        title="Projects that"
        titleEm="stand the test of time"
        subtitle="Residential, commercial, and industrial work—each delivered with disciplined coordination and clear communication."
      />
      <Suspense
        fallback={
          <div style={{ padding: "4rem", textAlign: "center", background: "#fff", color: "#333" }}>
            Loading projects…
          </div>
        }
      >
        <ProjectsSection projects={data.projects} />
      </Suspense>
    </>
  );
}
