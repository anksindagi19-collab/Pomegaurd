"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getDashboardStats } from "../../lib/history";
import { IconBarChart } from "../../components/Icons";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    setStats(getDashboardStats());
  }, []);

  if (!stats) {
    return (
      <div className="pg-container">
        <div className="pg-stats-grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="pg-card pg-stat-card">
              <div className="pg-skeleton" style={{ height: 14, width: "60%", marginBottom: 10 }} />
              <div className="pg-skeleton" style={{ height: 28, width: "40%" }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const healthyPct = stats.total ? Math.round((stats.healthy / stats.total) * 100) : 0;
  const diseasedPct = stats.total ? 100 - healthyPct : 0;

  return (
    <div className="pg-container">
      <h1 className="pg-section-title">Dashboard</h1>
      <p className="pg-section-sub">An overview of your scan activity so far.</p>

      <div className="pg-stats-grid">
        <div className="pg-card pg-stat-card">
          <div className="pg-stat-label">Total Scans</div>
          <div className="pg-stat-value">{stats.total}</div>
        </div>
        <div className="pg-card pg-stat-card">
          <div className="pg-stat-label">Healthy Plants</div>
          <div className="pg-stat-value" style={{ color: "var(--success)" }}>{stats.healthy}</div>
        </div>
        <div className="pg-card pg-stat-card">
          <div className="pg-stat-label">Diseased Plants</div>
          <div className="pg-stat-value" style={{ color: "var(--danger)" }}>{stats.diseased}</div>
        </div>
        <div className="pg-card pg-stat-card">
          <div className="pg-stat-label">Most Detected</div>
          <div className="pg-stat-value" style={{ fontSize: "1.3rem" }}>{stats.mostDetected}</div>
        </div>
      </div>

      {stats.total > 0 ? (
        <>
          <div className="pg-card pg-card-pad" style={{ marginTop: "1.5rem" }}>
            <h3 style={{ fontSize: "1rem", marginBottom: "1rem" }}>Crop Health Split</h3>
            <div className="pg-bar-chart">
              <div className="pg-bar-row">
                <span>Healthy</span>
                <div className="pg-confidence-track">
                  <div className="pg-confidence-fill" style={{ width: `${healthyPct}%`, background: "var(--success)" }} />
                </div>
                <span>{healthyPct}%</span>
              </div>
              <div className="pg-bar-row">
                <span>Diseased</span>
                <div className="pg-confidence-track">
                  <div className="pg-confidence-fill" style={{ width: `${diseasedPct}%`, background: "var(--danger)" }} />
                </div>
                <span>{diseasedPct}%</span>
              </div>
            </div>
          </div>

          <div className="pg-card pg-card-pad" style={{ marginTop: "1.5rem" }}>
            <h3 style={{ fontSize: "1rem", marginBottom: "1rem" }}>Recent Scans</h3>
            <div className="pg-history-grid">
              {stats.recent.map((entry) => (
                <div key={entry.id} className="pg-card pg-card-pad" style={{ padding: "0.9rem" }}>
                  <img src={entry.image} alt={entry.label} className="pg-history-thumb" />
                  <div style={{ marginTop: "0.6rem", fontWeight: 700, fontSize: "0.9rem" }}>{entry.label}</div>
                  <div style={{ color: "var(--ink-500)", fontSize: "0.8rem" }}>
                    {entry.confidence}% confidence
                  </div>
                </div>
              ))}
            </div>
            <Link href="/history" className="pg-btn pg-btn-secondary" style={{ marginTop: "1.25rem" }}>
              View Full History
            </Link>
          </div>
        </>
      ) : (
        <div className="pg-card pg-empty-state" style={{ marginTop: "1.5rem" }}>
          <div className="pg-dropzone-icon" style={{ display: "flex", justifyContent: "center" }}>
            <IconBarChart size={34} />
          </div>
          <p style={{ fontWeight: 700, marginBottom: "0.5rem" }}>No scans yet</p>
          <p style={{ marginBottom: "1.25rem" }}>Run your first detection to see stats here.</p>
          <Link href="/detect" className="pg-btn pg-btn-primary">Detect Disease</Link>
        </div>
      )}
    </div>
  );
}
