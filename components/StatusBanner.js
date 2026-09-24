import { IconAlertTriangle, IconInfo } from "./Icons";

const ICON_COMPONENTS = { error: IconAlertTriangle, warning: IconAlertTriangle, info: IconInfo };

// Maps internal error codes to safe, user-facing messages.
// Raw error objects / stack traces are never rendered to the user.
export const ERROR_MESSAGES = {
  MODEL_LOAD_FAILED:
    "We couldn't load the detection model. Please check your connection and refresh the page.",
  INVALID_FILE_TYPE: "That file type isn't supported. Please upload a JPG, JPEG, PNG, or WEBP image.",
  FILE_TOO_LARGE: "That image is too large. Please upload a file under 8MB.",
  IMAGE_DECODE_FAILED: "We couldn't read that image. Try a different file.",
  PREDICTION_FAILED: "Something went wrong while analyzing the image. Please try again.",
  CAMERA_UNAVAILABLE: "We couldn't access your camera. Check your browser permissions and try again.",
  NETWORK_ERROR: "A network issue interrupted the request. Please check your connection and retry.",
  GENERIC: "Something went wrong. Please try again.",
};

export default function StatusBanner({ type = "error", children }) {
  const Icon = ICON_COMPONENTS[type];
  return (
    <div className={`pg-banner pg-banner-${type}`} role={type === "error" ? "alert" : "status"}>
      <span aria-hidden style={{ display: "flex", marginTop: 1 }}>
        <Icon size={17} />
      </span>
      <span>{children}</span>
    </div>
  );
}
