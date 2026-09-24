export default function ConfidenceBar({ percentage, animate = true, color }) {
  const barColor =
    color ||
    (percentage >= 80 ? "var(--success)" : percentage >= 60 ? "var(--brand-500)" : "var(--warning)");

  return (
    <div className="pg-confidence-track" aria-label={`Confidence ${percentage}%`}>
      <div
        className="pg-confidence-fill"
        style={{
          width: animate ? `${percentage}%` : "0%",
          background: barColor,
        }}
      />
    </div>
  );
}
