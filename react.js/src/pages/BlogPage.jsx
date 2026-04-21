import React, { Suspense } from "react";
import { useOutletContext } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";

const BlogSection = React.lazy(() => import("./BlogSection.jsx"));

export default function BlogPage() {
  const { data } = useOutletContext();

  return (
    <>
      <PageHero
        variant="editorial"
        label="Insights"
        title="Ideas from"
        titleEm="the field"
        subtitle="Practical notes on construction management, quality, and delivery—written for owners, architects, and site teams."
      />
      <Suspense
        fallback={
          <div style={{ padding: "4rem", textAlign: "center", background: "#0a0a0a", color: "#C9A84C" }}>
            Loading articles…
          </div>
        }
      >
        <BlogSection blogs={data.blogs} />
      </Suspense>
    </>
  );
}
