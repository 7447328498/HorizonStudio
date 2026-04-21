import React, { Suspense } from "react";
import { useOutletContext } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";

const ContactSection = React.lazy(() => import("./ContactSection.jsx"));

export default function ContactPage() {
  const { data, onNewInquiry } = useOutletContext();

  return (
    <>
      <PageHero
        variant="default"
        label="Start a conversation"
        title="Tell us about"
        titleEm="your next build"
        subtitle="Share your timeline, location, and goals—we will respond with clear next steps and the right point of contact."
      />
      <Suspense
        fallback={
          <div style={{ padding: "4rem", textAlign: "center", background: "#F5F0E8", color: "#333" }}>
            Loading contact…
          </div>
        }
      >
        <ContactSection contact={data.contact} onNewInquiry={onNewInquiry} />
      </Suspense>
    </>
  );
}
