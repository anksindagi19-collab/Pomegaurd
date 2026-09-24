"use client";

import { useEffect, useRef, useState } from "react";
import { IconCamera } from "./Icons";

export default function CameraCapture({ onCapture, onError, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function startCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          onError?.("CAMERA_UNAVAILABLE");
          return;
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setReady(true);
        }
      } catch {
        onError?.("CAMERA_UNAVAILABLE");
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [onError]);

  const capture = () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    onCapture?.(dataUrl);
  };

  return (
    <div className="pg-card pg-card-pad pg-fade-in">
      <div style={{ borderRadius: "var(--radius-md)", overflow: "hidden", background: "#0f3320" }}>
        <video ref={videoRef} playsInline muted style={{ width: "100%", display: "block" }} />
      </div>
      <div className="pg-upload-actions">
        <button type="button" className="pg-btn pg-btn-primary" onClick={capture} disabled={!ready}>
          <IconCamera size={17} />
          Capture Photo
        </button>
        <button type="button" className="pg-btn pg-btn-ghost" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}
