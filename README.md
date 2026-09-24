# 🌿 PomeGaurd

**AI-powered pomegranate disease detection, built for growers.**

PomeGaurd analyzes a photo of a pomegranate fruit and instantly identifies common diseases,
along with confidence scoring and practical treatment/prevention guidance — all running
on-device in the browser.

---

## Overview

PomeGaurd is a Next.js web application that pairs a clean, modern agricultural UI with an
on-device TensorFlow.js deep learning model. Growers can upload a photo (or capture one with
their camera), get an instant diagnosis, review symptoms/causes/treatment/prevention for the
detected condition, and track scan history and stats over time.

Detection runs entirely client-side — no image is ever sent to a server.

## Features

- **Modern, responsive UI** — clean agricultural design system across home, detect, dashboard,
  history, and about pages; works on mobile, tablet, laptop, and desktop.
- **AI disease detection** — upload → preprocess → model inference → prediction → confidence →
  disease information, all in the browser.
- **Drag & drop upload** — with file-type and file-size validation (JPG, JPEG, PNG, WEBP).
- **Camera capture** — open your device camera, capture, preview, and detect directly.
- **Structured disease database** — a single data layer (`lib/diseaseData.js`) is the source of
  truth for disease descriptions, symptoms, causes, treatment, and prevention — no duplication
  across the UI.
- **Low-confidence flagging** — predictions under the confidence threshold are clearly marked
  as uncertain.
- **Detection history** — stored locally in the browser; view, delete, and filter/search past
  scans.
- **Dashboard** — total scans, healthy vs. diseased counts, most detected disease, and recent
  scan thumbnails.
- **Safe error handling** — technical errors are never shown to the user; every failure state
  maps to a clear, human-readable message.

## Supported Diseases

| Class | Severity |
|---|---|
| Alternaria Fruit Spot | Moderate |
| Anthracnose | High |
| Bacterial Blight | Critical |
| Cercospora Leaf & Fruit Spot | Moderate |
| Healthy | — |

Full details for each condition (symptoms, causes, treatment, prevention) live in
[`lib/diseaseData.js`](./lib/diseaseData.js).

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19
- **AI/ML:** TensorFlow.js (`@tensorflow/tfjs`), on-device graph model inference
- **Styling:** Custom CSS design system (no heavy UI framework dependency)
- **Storage:** Browser `localStorage` for detection history (no backend required)

## Project Structure

```
PomeGaurd/
├── app/
│   ├── layout.js          # Root layout, navbar/footer, SEO metadata
│   ├── page.js             # Home page
│   ├── globals.css         # PomeGaurd design system
│   ├── detect/page.js      # Upload/camera → detect workflow
│   ├── dashboard/page.js   # Stats dashboard
│   ├── history/page.js     # Detection history (view/delete/filter)
│   └── about/page.js       # About + AI pipeline explanation
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── UploadBox.js        # Drag & drop + validation
│   ├── CameraCapture.js    # Device camera capture
│   ├── ResultPanel.js      # Full prediction result UI
│   ├── ConfidenceBar.js
│   ├── SeverityBadge.js
│   └── StatusBanner.js     # Safe, human-readable error/warning/info banners
├── lib/
│   ├── diseaseData.js      # Single source of truth for disease info
│   ├── model.js            # Model loading + inference logic
│   └── history.js          # localStorage-backed history utilities
├── public/
│   ├── model/               # TensorFlow.js model files
│   └── favicon.svg
├── .env.example
└── package.json
```

## How the AI Pipeline Works

1. **Upload** — an image is provided via drag-and-drop, file browser, or device camera.
2. **Preprocess** — the image is drawn to a 224×224 canvas and converted into a tensor.
3. **AI Model** — a TensorFlow.js graph model (EfficientNetB0-based) runs inference in the browser.
4. **Prediction** — the model returns a probability for each class (four diseases + healthy).
5. **Confidence** — the top prediction's confidence is checked against a threshold; low-confidence
   results are clearly flagged as uncertain.
6. **Disease Information** — symptoms, causes, treatment, and prevention are looked up from the
   structured disease data layer and displayed alongside the result.

## Installation

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Build Instructions

```bash
npm run build
npm run start
```

## Environment Variables

PomeGaurd runs fully client-side and requires no secrets to build or run. See
[`.env.example`](./.env.example) for the (optional) variables it supports.

## Future Improvements

- Server-side model hosting/versioning for larger or updated models
- User accounts with cloud-synced history across devices
- Batch detection for multiple images at once
- Additional disease classes and leaf-level detection
- Offline/PWA support for field use with no connectivity
- Localization for regional languages

## License

See [`LICENSE`](./LICENSE).
