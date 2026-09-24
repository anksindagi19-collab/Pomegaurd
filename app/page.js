import Link from "next/link";
import {
  IconLeaf,
  IconBolt,
  IconTarget,
  IconClipboard,
  IconCamera,
  IconBarChart,
  IconClock,
  IconSearch,
} from "../components/Icons";

const FEATURES = [
  {
    icon: IconBolt,
    title: "Instant Detection",
    desc: "Get a disease prediction in seconds, powered by an on-device deep learning model — no server round-trip needed.",
  },
  {
    icon: IconTarget,
    title: "Confidence Scoring",
    desc: "Every result comes with a clear confidence percentage, so you know how much to trust the prediction.",
  },
  {
    icon: IconClipboard,
    title: "Actionable Guidance",
    desc: "Get symptoms, causes, treatment, and prevention tips for every detected condition — not just a label.",
  },
  {
    icon: IconCamera,
    title: "Camera or Upload",
    desc: "Snap a photo directly from your device camera, or drag and drop an existing image.",
  },
  {
    icon: IconBarChart,
    title: "Scan Dashboard",
    desc: "Track total scans, healthy vs. diseased ratio, and the most frequently detected disease over time.",
  },
  {
    icon: IconClock,
    title: "Detection History",
    desc: "Revisit past scans anytime, with the image, result, and confidence saved for quick reference.",
  },
];

export default function HomePage() {
  return (
    <div className="pg-container">
      <section className="pg-hero">
        <div>
          <span className="pg-eyebrow">
            <IconLeaf size={14} />
            Agricultural AI
          </span>
          <h1>Protect your pomegranate harvest with AI</h1>
          <p className="pg-hero-sub">
            PomeGaurd analyzes a photo of your pomegranate fruit and instantly identifies common
            diseases — Alternaria, Anthracnose, Bacterial Blight, and Cercospora — along with
            practical treatment and prevention advice.
          </p>
          <div className="pg-hero-actions">
            <Link href="/detect" className="pg-btn pg-btn-primary">
              <IconSearch size={17} />
              Detect Disease Now
            </Link>
            <Link href="/dashboard" className="pg-btn pg-btn-secondary">
              View Dashboard
            </Link>
          </div>
        </div>
        <div className="pg-hero-visual" aria-hidden>
          <img src="/pomegranate-logo.png" alt="" className="pg-hero-logo" />
        </div>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2 className="pg-section-title">Everything you need to safeguard your crop</h2>
        <p className="pg-section-sub">A complete workflow from photo to actionable diagnosis.</p>

        <div className="pg-feature-grid">
          {FEATURES.map((f) => (
            <div key={f.title} className="pg-card pg-card-pad">
              <div className="pg-feature-icon" aria-hidden>
                <f.icon size={21} />
              </div>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "0.4rem" }}>{f.title}</h3>
              <p style={{ color: "var(--ink-500)", fontSize: "0.9rem", lineHeight: 1.55 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pg-card pg-card-pad" style={{ marginTop: "3rem", textAlign: "center" }}>
        <h2 className="pg-section-title" style={{ marginBottom: "0.6rem" }}>
          Ready to check your pomegranates?
        </h2>
        <p style={{ color: "var(--ink-500)", marginBottom: "1.5rem" }}>
          Upload a photo or use your camera to get a diagnosis in seconds.
        </p>
        <Link href="/detect" className="pg-btn pg-btn-primary">
          Start Detection
        </Link>
      </section>
    </div>
  );
}
