const SEVERITY_CLASS = {
  None: "pg-badge-none",
  Moderate: "pg-badge-moderate",
  High: "pg-badge-high",
  Critical: "pg-badge-critical",
};

export default function SeverityBadge({ severity }) {
  const cls = SEVERITY_CLASS[severity] || "pg-badge-moderate";
  return (
    <span className={`pg-badge ${cls}`}>
      {severity === "None" ? "Healthy" : `${severity} risk`}
    </span>
  );
}
