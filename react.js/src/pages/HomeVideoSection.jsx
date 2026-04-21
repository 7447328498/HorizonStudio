import { useMemo } from "react";

const GOLD = "#C9A84C";

function parseVideoUrl(raw) {
  const url = (raw || "").trim();
  if (!url) return { kind: "none" };
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      if (id) return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${id}` };
    }
    if (host.includes("youtube.com")) {
      let id = parsed.searchParams.get("v");
      if (!id) {
        const parts = parsed.pathname.split("/").filter(Boolean);
        const si = parts.indexOf("embed");
        if (si >= 0 && parts[si + 1]) id = parts[si + 1];
        else if (parts[0] === "shorts" && parts[1]) id = parts[1];
      }
      if (id) return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${id}` };
    }
    if (host.includes("vimeo.com") && !host.startsWith("player.")) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const last = parts[parts.length - 1];
      if (last && /^\d+$/.test(last)) {
        return { kind: "vimeo", embedUrl: `https://player.vimeo.com/video/${last}` };
      }
    }
  } catch {
    /* fall through */
  }
  return { kind: "src", src: url };
}

const styles = `
.home-video-section {
  background: #0a0a0a;
  color: #fff;
  padding: 5rem 4rem;
  border-top: 1px solid rgba(201,168,76,0.15);
}
.home-video-inner { max-width: 1100px; margin: 0 auto; }
.home-video-head { text-align: center; margin-bottom: 2.5rem; }
.home-video-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  font-weight: 600;
  line-height: 1.25;
  color: #fff;
}
.home-video-desc {
  margin-top: 1.25rem;
  max-width: 720px;
  margin-left: auto;
  margin-right: auto;
  font-size: 0.95rem;
  line-height: 1.8;
  color: rgba(255,255,255,0.72);
}
.home-video-frame {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(201,168,76,0.25);
  box-shadow: 0 24px 60px rgba(0,0,0,0.45);
  aspect-ratio: 16 / 9;
  background: #111;
}
.home-video-frame iframe,
.home-video-frame video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}
@media (max-width: 768px) {
  .home-video-section { padding: 3.5rem 1.5rem; }
}
`;

export default function HomeVideoSection({ homeVideo }) {
  const parsed = useMemo(() => parseVideoUrl(homeVideo?.url), [homeVideo?.url]);
  const title = (homeVideo?.title || "").trim();
  const description = (homeVideo?.description || "").trim();
  const hasMedia = parsed.kind !== "none";
  const hasCopy = Boolean(title || description);

  if (!hasMedia && !hasCopy) return null;

  return (
    <>
      <style>{styles}</style>
      <section id="studio-video" className="home-video-section" aria-label="Featured video">
        <div className="home-video-inner">
          {(title || description) && (
            <div className="home-video-head">
              {title && <h2 className="home-video-title">{title}</h2>}
              {description && <p className="home-video-desc">{description}</p>}
            </div>
          )}

          {hasMedia && (
            <div className="home-video-frame">
              {parsed.kind === "youtube" && (
                <iframe
                  title="Featured studio video"
                  src={`${parsed.embedUrl}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
              {parsed.kind === "vimeo" && (
                <iframe
                  title="Featured studio video"
                  src={parsed.embedUrl}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
              {parsed.kind === "src" && (
                <video src={parsed.src} controls playsInline preload="metadata">
                  Your browser does not support embedded video.
                </video>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
