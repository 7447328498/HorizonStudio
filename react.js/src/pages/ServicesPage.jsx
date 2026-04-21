import React, { Suspense } from "react";
import { useOutletContext } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";

const ServicesSection = React.lazy(() => import("./ServicesSection.jsx"));

export default function ServicesPage() {
  const { data } = useOutletContext();

  return (
    <>
      <PageHero
        variant="earth"
        label="What we do"
        title="End-to-end"
        titleEm="project leadership"
        subtitle="From feasibility through handover—studies, design coordination, estimation, site management, and quality control."
      />
      <Suspense
        fallback={
          <div style={{ padding: "4rem", textAlign: "center", background: "#fff", color: "#333" }}>
            Loading services…
          </div>
        }
      >
        <ServicesSection services={data.services} />
      </Suspense>
    </>
  );
}
