"use client";

import { useEffect, useState } from "react";
import ConfidenceBar from "./ConfidenceBar";
import SeverityBadge from "./SeverityBadge";
import StatusBanner from "./StatusBanner";
import AreaBreakdown from "./AreaBreakdown";
import { LOW_CONFIDENCE_THRESHOLD } from "../lib/diseaseData";

export default function ResultPanel({ imageSrc, top, results, isLowConfidence, area }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(false);
    const t = setTimeout(() => setAnimate(true), 80);
    return () => clearTimeout(t);
  }, [top]);

  const info = top.info;

  return (
    <div className="pg-result-layout pg-fade-in">
      <div className="pg-preview-frame">
        <img src={imageSrc} alt="Scanned pomegranate" />
      </div>

      <div>
        <div className="pg-result-header">
          <div>
            <div style={{ color: "var(--ink-500)", fontSize: "0.82rem", fontWeight: 600 }}>
              Detected Result
            </div>
            <div className="pg-result-title">{info?.name || top.label}</div>
          </div>
          <SeverityBadge severity={info?.severity || "Moderate"} />
        </div>

        {isLowConfidence && (
          <div style={{ marginTop: "1rem" }}>
            <StatusBanner type="warning">
              This prediction has low confidence ({top.percentage}%). Consider retaking the photo
              in better lighting or from a closer angle for a more reliable result.
            </StatusBanner>
          </div>
        )}

        <div style={{ marginTop: "1.25rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.4rem" }}>
            <span>Confidence</span>
            <span>{top.percentage}%</span>
          </div>
          <ConfidenceBar percentage={animate ? top.percentage : 0} />
        </div>

        {area && (
          <AreaBreakdown
            affectedPercentage={area.affectedPercentage}
            healthyPercentage={area.healthyPercentage}
            animate={animate}
          />
        )}

        {info && (
          <>
            <p style={{ marginTop: "1.25rem", color: "var(--ink-700)", fontSize: "0.92rem", lineHeight: 1.6 }}>
              {info.description}
            </p>

            {info.symptoms?.length > 0 && (
              <div className="pg-info-block">
                <h4>Symptoms</h4>
                <ul>{info.symptoms.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            )}

            {info.causes?.length > 0 && (
              <div className="pg-info-block">
                <h4>Causes</h4>
                <ul>{info.causes.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            )}

            {info.treatment?.length > 0 && (
              <div className="pg-info-block">
                <h4>Treatment</h4>
                <ul>{info.treatment.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            )}

            {info.prevention?.length > 0 && (
              <div className="pg-info-block">
                <h4>Prevention</h4>
                <ul>{info.prevention.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            )}
          </>
        )}

        <div className="pg-other-preds">
          <h4 style={{ fontSize: "0.85rem", color: "var(--ink-500)", fontWeight: 700, marginBottom: "0.2rem" }}>
            Other possibilities
          </h4>
          {results.slice(1).filter((r) => r.label !== "Healthy").map((r) => (
            <div className="pg-other-pred-row" key={r.label}>
              <span className="pg-other-pred-label">{r.label}</span>
              <ConfidenceBar percentage={animate ? r.percentage : 0} color="var(--ink-300)" />
              <span className="pg-other-pred-pct">{r.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { LOW_CONFIDENCE_THRESHOLD };
