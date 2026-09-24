"use client";

import { useRef, useState } from "react";
import { IconUpload } from "./Icons";

const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_FILE_SIZE_MB = 8;

export default function UploadBox({ onFileAccepted, onError, disabled }) {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const validateAndAccept = (file) => {
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      onError?.("INVALID_FILE_TYPE");
      return;
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      onError?.("FILE_TOO_LARGE");
      return;
    }
    onFileAccepted?.(file);
  };

  return (
    <div
      className={`pg-dropzone ${dragOver ? "drag-over" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        if (!disabled) validateAndAccept(e.dataTransfer.files?.[0]);
      }}
      onClick={() => !disabled && fileInputRef.current?.click()}
      role="button"
      tabIndex={0}
      aria-disabled={disabled}
    >
      <input
        ref={fileInputRef}
        type="file"
        hidden
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={(e) => validateAndAccept(e.target.files?.[0])}
      />
      <div className="pg-dropzone-icon" aria-hidden style={{ display: "flex", justifyContent: "center", color: "var(--brand-500)" }}>
        <IconUpload size={38} />
      </div>
      <p style={{ fontWeight: 700, fontSize: "1.05rem" }}>
        Drag & drop a pomegranate image
      </p>
      <p style={{ color: "var(--ink-500)", marginTop: "0.4rem", fontSize: "0.88rem" }}>
        or click to browse — JPG, JPEG, PNG, WEBP (max {MAX_FILE_SIZE_MB}MB)
      </p>
    </div>
  );
}

export { ACCEPTED_TYPES, MAX_FILE_SIZE_MB };
