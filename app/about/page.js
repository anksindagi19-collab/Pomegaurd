export const metadata = {
  title: "About",
  description: "Learn how PomeGaurd's AI pipeline detects pomegranate diseases.",
};

const PIPELINE = [
  { step: "1. Upload", desc: "Provide a photo via drag-and-drop, file browser, or your device camera." },
  { step: "2. Preprocess", desc: "The image is resized to 224×224 and converted into a tensor in your browser." },
  { step: "3. AI Model", desc: "A TensorFlow.js model (EfficientNetB0-based) runs inference entirely on-device." },
  { step: "4. Prediction", desc: "The model outputs a probability for each disease class plus healthy." },
  { step: "5. Confidence", desc: "The top prediction's confidence is checked — low-confidence results are flagged." },
  { step: "6. Disease Info", desc: "Symptoms, causes, treatment, and prevention are pulled from the disease database." },
];

export default function AboutPage() {
  return (
    <div className="pg-container" style={{ maxWidth: 820 }}>
      <h1 className="pg-section-title">About PomeGaurd</h1>
      <p className="pg-section-sub">
        PomeGaurd is an AI-powered tool that helps growers identify common pomegranate fruit
        diseases quickly, using nothing more than a photo.
      </p>

      <div className="pg-card pg-card-pad">
        <h3 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>How the detection pipeline works</h3>
        <div style={{ display: "grid", gap: "0.9rem" }}>
          {PIPELINE.map((p) => (
            <div key={p.step} style={{ display: "flex", gap: "0.9rem", alignItems: "flex-start" }}>
              <div
                style={{
                  minWidth: 34,
                  height: 34,
                  borderRadius: 10,
                  background: "var(--brand-50)",
                  color: "var(--brand-700)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                }}
              >
                {p.step.split(".")[0]}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.92rem" }}>{p.step.split(". ")[1]}</div>
                <div style={{ color: "var(--ink-500)", fontSize: "0.87rem" }}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pg-card pg-card-pad" style={{ marginTop: "1.5rem" }}>
        <h3 style={{ fontSize: "1.05rem", marginBottom: "0.6rem" }}>Supported Conditions</h3>
        <p style={{ color: "var(--ink-500)", fontSize: "0.9rem", lineHeight: 1.6 }}>
          Alternaria, Anthracnose, Bacterial Blight, Cercospora, and Healthy fruit. Detection runs
          entirely in your browser — images are never uploaded to a server.
        </p>
      </div>

      <div className="pg-card pg-card-pad" style={{ marginTop: "1.5rem" }}>
        <h3 style={{ fontSize: "1.05rem", marginBottom: "0.6rem" }}>Disclaimer</h3>
        <p style={{ color: "var(--ink-500)", fontSize: "0.9rem", lineHeight: 1.6 }}>
          PomeGaurd is a decision-support tool, not a substitute for professional agronomic advice.
          For critical crop decisions, please consult a local agricultural extension expert.
        </p>
      </div>
    </div>
  );
}
