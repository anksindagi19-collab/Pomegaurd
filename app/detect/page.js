"use client";

import { useEffect, useState } from "react";
import UploadBox from "../../components/UploadBox";
import CameraCapture from "../../components/CameraCapture";
import ResultPanel from "../../components/ResultPanel";
import StatusBanner, { ERROR_MESSAGES } from "../../components/StatusBanner";
import { loadDiseaseModel, predictDisease } from "../../lib/model";
import { estimateAffectedArea } from "../../lib/areaAnalysis";
import { addHistoryEntry } from "../../lib/history";
import { IconCamera, IconSearch, IconRotate } from "../../components/Icons";

export default function DetectPage() {
  const [model, setModel] = useState(null);
  const [modelStatus, setModelStatus] = useState("loading"); // loading | ready | error
  const [imagePreview, setImagePreview] = useState(null);
  const [prediction, setPrediction] = useState(null); // { results, top, isLowConfidence }
  const [area, setArea] = useState(null); // { affectedPercentage, healthyPercentage }
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [errorCode, setErrorCode] = useState(null);

  useEffect(() => {
    let cancelled = false;
    loadDiseaseModel()
      .then((m) => {
        if (cancelled) return;
        setModel(m);
        setModelStatus("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setModelStatus("error");
        setErrorCode("MODEL_LOAD_FAILED");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const reset = () => {
    setImagePreview(null);
    setPrediction(null);
    setArea(null);
    setErrorCode(null);
  };

  const acceptFile = (file) => {
    setErrorCode(null);
    reset();
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.onerror = () => setErrorCode("IMAGE_DECODE_FAILED");
    reader.readAsDataURL(file);
  };

  const acceptCameraCapture = (dataUrl) => {
    setErrorCode(null);
    reset();
    setImagePreview(dataUrl);
    setShowCamera(false);
  };

  const runDetection = async () => {
    if (!model || !imagePreview) return;
    setIsAnalyzing(true);
    setErrorCode(null);
    try {
      const outcome = await predictDisease(model, imagePreview);
      setPrediction(outcome);

      // Area estimation is a best-effort visual add-on — if it fails for any
      // reason, the diagnosis above still stands on its own.
      let areaEstimate = null;
      try {
        areaEstimate = await estimateAffectedArea(imagePreview);
        setArea(areaEstimate);
      } catch {
        setArea(null);
      }

      addHistoryEntry({
        image: imagePreview,
        label: outcome.top.label,
        isHealthy: !!outcome.top.info?.isHealthy,
        confidence: outcome.top.percentage,
        lowConfidence: outcome.isLowConfidence,
        affectedPercentage: areaEstimate?.affectedPercentage ?? null,
      });
    } catch {
      setErrorCode("PREDICTION_FAILED");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="pg-container" style={{ maxWidth: 920 }}>
      <h1 className="pg-section-title">Detect Disease</h1>
      <p className="pg-section-sub">
        Upload a clear photo of a pomegranate fruit, or use your camera, to get an instant AI
        diagnosis.
      </p>

      {modelStatus === "loading" && (
        <div style={{ marginBottom: "1.25rem" }}>
          <StatusBanner type="info">Loading the detection model…</StatusBanner>
        </div>
      )}

      {errorCode && (
        <div style={{ marginBottom: "1.25rem" }}>
          <StatusBanner type="error">{ERROR_MESSAGES[errorCode] || ERROR_MESSAGES.GENERIC}</StatusBanner>
        </div>
      )}

      {!imagePreview && !showCamera && (
        <div className="pg-card pg-card-pad">
          <UploadBox
            onFileAccepted={acceptFile}
            onError={(code) => setErrorCode(code)}
            disabled={modelStatus !== "ready"}
          />
          <div className="pg-upload-actions">
            <button
              type="button"
              className="pg-btn pg-btn-secondary"
              onClick={() => setShowCamera(true)}
              disabled={modelStatus !== "ready"}
            >
              <IconCamera size={17} />
              Use Camera
            </button>
          </div>
        </div>
      )}

      {showCamera && !imagePreview && (
        <CameraCapture
          onCapture={acceptCameraCapture}
          onError={(code) => {
            setErrorCode(code);
            setShowCamera(false);
          }}
          onClose={() => setShowCamera(false)}
        />
      )}

      {imagePreview && !prediction && (
        <div className="pg-card pg-card-pad pg-fade-in" style={{ position: "relative" }}>
          {isAnalyzing && (
            <div className="pg-loading-overlay">
              <div className="pg-spinner" />
              <p className="pg-loading-text">Analyzing image…</p>
            </div>
          )}
          <div className="pg-preview-frame">
            <img src={imagePreview} alt="Selected pomegranate" />
          </div>
          <div className="pg-upload-actions">
            <button type="button" className="pg-btn pg-btn-primary" onClick={runDetection} disabled={isAnalyzing}>
              {isAnalyzing ? "Analyzing…" : (
                <>
                  <IconSearch size={17} />
                  Detect Disease
                </>
              )}
            </button>
            <button type="button" className="pg-btn pg-btn-ghost" onClick={reset} disabled={isAnalyzing}>
              Remove Image
            </button>
          </div>
        </div>
      )}

      {imagePreview && prediction && (
        <div className="pg-card pg-card-pad">
          <ResultPanel
            imageSrc={imagePreview}
            top={prediction.top}
            results={prediction.results}
            isLowConfidence={prediction.isLowConfidence}
            area={area}
          />
          <button
            type="button"
            className="pg-btn pg-btn-secondary pg-btn-block"
            style={{ marginTop: "2rem" }}
            onClick={reset}
          >
            <IconRotate size={15} />
            Scan Another Image
          </button>
        </div>
      )}
    </div>
  );
}
