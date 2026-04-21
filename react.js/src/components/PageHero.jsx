const GOLD = "#C9A84C";

const styles = `
.page-hero {
  padding: 7.5rem 4rem 2.5rem;
  background: linear-gradient(160deg, #0a0a0a 0%, #121212 45%, #0a0a0a 100%);
  border-bottom: 1px solid rgba(201,168,76,0.1);
}
.page-hero--warm {
  background: linear-gradient(145deg, #0f0c08 0%, #1a1510 40%, #0a0a0a 100%);
  border-bottom-color: rgba(201,168,76,0.18);
}
.page-hero--slate {
  background: linear-gradient(165deg, #0a0c10 0%, #141820 50%, #0a0a0a 100%);
  border-bottom-color: rgba(160,180,200,0.12);
}
.page-hero--earth {
  background: linear-gradient(155deg, #0c0a08 0%, #181410 48%, #0a0908 100%);
  border-bottom-color: rgba(180,140,90,0.15);
}
.page-hero--editorial {
  background: linear-gradient(170deg, #080808 0%, #111 35%, #0a0a0a 100%);
  border-bottom-color: rgba(255,255,255,0.06);
}
.page-hero--studio {
  background: linear-gradient(135deg, #0a0a0a 0%, #161616 55%, #0d0d0d 100%);
  border-bottom-color: rgba(201,168,76,0.22);
}
.page-hero--line {
  width: 72px;
  height: 3px;
  background: ${GOLD};
  margin-top: 1.5rem;
  opacity: 0.85;
}
.page-hero--slate .page-hero--line { background: #8fa3b8; opacity: 0.7; }
.page-hero--earth .page-hero--line { background: #b8955c; opacity: 0.75; }
.page-hero--editorial .page-hero--line { background: rgba(255,255,255,0.35); }
.page-hero-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 400;
  color: #fff;
  line-height: 1.15;
  margin-top: 0.35rem;
}
.page-hero-title em { font-style: italic; color: ${GOLD}; }
.page-hero--slate .page-hero-title em { color: #b8c8d8; }
.page-hero--earth .page-hero-title em { color: #d4a574; }
.page-hero-sub {
  max-width: 36rem;
  margin-top: 1.25rem;
  font-size: 0.95rem;
  line-height: 1.75;
  color: rgba(255,255,255,0.45);
}
@media (max-width: 768px) {
  .page-hero { padding: 6.5rem 1.5rem 2rem; }
}
`;

export default function PageHero({ label, title, titleEm, subtitle, variant = "default" }) {
  const mod =
    variant === "warm"
      ? "page-hero--warm"
      : variant === "slate"
        ? "page-hero--slate"
        : variant === "earth"
          ? "page-hero--earth"
          : variant === "editorial"
            ? "page-hero--editorial"
            : variant === "studio"
              ? "page-hero--studio"
              : "";

  return (
    <>
      <style>{styles}</style>
      <header className={`page-hero ${mod}`.trim()}>
        <div className="container">
          <p className="section-label" style={{ color: "var(--gold)" }}>
            {label}
          </p>
          <h1 className="page-hero-title">
            {title}
            {titleEm ? (
              <>
                {" "}
                <em>{titleEm}</em>
              </>
            ) : null}
          </h1>
          {subtitle ? <p className="page-hero-sub">{subtitle}</p> : null}
          <div className="page-hero--line" aria-hidden />
        </div>
      </header>
    </>
  );
}
