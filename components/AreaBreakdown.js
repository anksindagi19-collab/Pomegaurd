export default function AreaBreakdown({ affectedPercentage, healthyPercentage, animate = true }) {
  return (
    <div className="pg-area-block">
      <h4>Estimated Area Coverage</h4>

      <div className="pg-area-row">
        <span className="pg-area-row-label">Affected area</span>
        <div className="pg-confidence-track">
          <div
            className="pg-confidence-fill"
            style={{
              width: animate ? `${affectedPercentage}%` : "0%",
              background: "var(--danger)",
            }}
          />
        </div>
        <span className="pg-area-row-pct">{affectedPercentage}%</span>
      </div>

      <div className="pg-area-row">
        <span className="pg-area-row-label">Healthy area</span>
        <div className="pg-confidence-track">
          <div
            className="pg-confidence-fill"
            style={{
              width: animate ? `${healthyPercentage}%` : "0%",
              background: "var(--success)",
            }}
          />
        </div>
        <span className="pg-area-row-pct">{healthyPercentage}%</span>
      </div>

      <p className="pg-area-note">
        Estimated visually from color and texture patterns in the photo — not a precise
        measurement. Use it as a rough sense of scale alongside the diagnosis above.
      </p>
    </div>
  );
}
