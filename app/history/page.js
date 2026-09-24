"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SeverityBadge from "../../components/SeverityBadge";
import { getHistory, deleteHistoryEntry, clearHistory } from "../../lib/history";
import { getDiseaseInfo } from "../../lib/diseaseData";
import { IconClock } from "../../components/Icons";

export default function HistoryPage() {
  const [history, setHistory] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all | healthy | diseased
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const filtered = useMemo(() => {
    if (!history) return [];
    return history.filter((entry) => {
      if (filter === "healthy" && !entry.isHealthy) return false;
      if (filter === "diseased" && entry.isHealthy) return false;
      if (query && !entry.label.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [history, query, filter]);

  const handleDelete = (id) => {
    const updated = deleteHistoryEntry(id);
    setHistory(updated);
    if (selected?.id === id) setSelected(null);
  };

  const handleClearAll = () => {
    clearHistory();
    setHistory([]);
    setSelected(null);
  };

  if (!history) {
    return <div className="pg-container" />;
  }

  return (
    <div className="pg-container">
      <h1 className="pg-section-title">Detection History</h1>
      <p className="pg-section-sub">Review, search, and manage your previous scans.</p>

      {history.length > 0 && (
        <div className="pg-history-toolbar">
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            <input
              className="pg-search-input"
              placeholder="Search by disease name…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="pg-search-input"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All results</option>
              <option value="healthy">Healthy only</option>
              <option value="diseased">Diseased only</option>
            </select>
          </div>
          <button type="button" className="pg-btn pg-btn-danger pg-btn-sm" onClick={handleClearAll}>
            Clear All History
          </button>
        </div>
      )}

      {history.length === 0 ? (
        <div className="pg-card pg-empty-state">
          <div className="pg-dropzone-icon" style={{ display: "flex", justifyContent: "center" }}>
            <IconClock size={34} />
          </div>
          <p style={{ fontWeight: 700, marginBottom: "0.5rem" }}>No history yet</p>
          <p style={{ marginBottom: "1.25rem" }}>Your past scans will show up here.</p>
          <Link href="/detect" className="pg-btn pg-btn-primary">Detect Disease</Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="pg-card pg-empty-state">
          <p>No scans match your search.</p>
        </div>
      ) : (
        <div className="pg-history-grid">
          {filtered.map((entry) => (
            <div key={entry.id} className="pg-card pg-card-pad" style={{ padding: "0.9rem" }}>
              <img src={entry.image} alt={entry.label} className="pg-history-thumb" />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: "0.65rem" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{entry.label}</div>
                  <div style={{ color: "var(--ink-500)", fontSize: "0.78rem" }}>
                    {new Date(entry.timestamp).toLocaleString()}
                  </div>
                </div>
                <SeverityBadge severity={getDiseaseInfo(entry.label)?.severity || "Moderate"} />
              </div>
              <div style={{ color: "var(--ink-500)", fontSize: "0.8rem", marginTop: "0.35rem" }}>
                {entry.confidence}% confidence{entry.lowConfidence ? " · low confidence" : ""}
              </div>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                <button
                  type="button"
                  className="pg-btn pg-btn-secondary pg-btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => setSelected(entry)}
                >
                  View
                </button>
                <button
                  type="button"
                  className="pg-btn pg-btn-danger pg-btn-sm"
                  onClick={() => handleDelete(entry.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="pg-loading-overlay"
          style={{ position: "fixed", borderRadius: 0, zIndex: 100, padding: "2rem" }}
          onClick={() => setSelected(null)}
        >
          <div
            className="pg-card pg-card-pad pg-fade-in"
            style={{ maxWidth: 480, width: "100%", textAlign: "left" }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.label}
              style={{ width: "100%", borderRadius: "var(--radius-md)", marginBottom: "1rem" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: "1.2rem" }}>{selected.label}</h3>
              <SeverityBadge severity={getDiseaseInfo(selected.label)?.severity || "Moderate"} />
            </div>
            <p style={{ color: "var(--ink-500)", fontSize: "0.85rem", marginTop: "0.4rem" }}>
              {selected.confidence}% confidence · {new Date(selected.timestamp).toLocaleString()}
            </p>
            <p style={{ marginTop: "0.9rem", fontSize: "0.9rem", color: "var(--ink-700)", lineHeight: 1.6 }}>
              {getDiseaseInfo(selected.label)?.description}
            </p>
            <button
              type="button"
              className="pg-btn pg-btn-secondary pg-btn-block"
              style={{ marginTop: "1.25rem" }}
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
