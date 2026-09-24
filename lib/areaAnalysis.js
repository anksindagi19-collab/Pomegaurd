"use client";

// ============================================================================
// PomeGaurd Area Analysis
// The classification model tells us WHICH disease is most likely, but it has
// no notion of pixel regions — it cannot say "this part of the fruit is
// affected." This module fills that gap with a lightweight color heuristic:
// it samples the image's pixels, classifies each one as "healthy-looking
// rind" or "lesion-like" based on hue/saturation/brightness, and reports the
// split as an approximate percentage.
//
// This is a visual estimate, not a validated segmentation model. It is
// meant to give growers a rough sense of scale ("a small spot" vs. "most of
// the fruit"), not a precise measurement. Every consumer of this data should
// present it as an estimate.
// ============================================================================

const SAMPLE_SIZE = 200; // downscale for fast, consistent pixel sampling

function rgbToHsv(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;

  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : d / max;
  const v = max;
  return [h, s, v];
}

// Background pixels (studio backdrops, plain surfaces) are excluded so the
// percentage reflects the fruit's rind only, not the whole photo.
function isBackgroundPixel(h, s, v) {
  if (v > 0.94 && s < 0.12) return true; // near-white backdrop
  if (v < 0.06) return true; // near-black backdrop / deep shadow
  return false;
}

// Flags a pixel as lesion-like: dark blotches, desaturated brown/grey spots,
// and the brown-to-dark-orange necrotic rings typical of the diseases this
// app covers (Alternaria, Anthracnose, Bacterial Blight, Cercospora).
function isAffectedPixel(h, s, v) {
  if (v < 0.28) return true;
  if (s < 0.35 && v < 0.65) return true;
  if (h >= 15 && h <= 45 && s > 0.4 && v < 0.55) return true;
  return false;
}

/**
 * Estimates affected vs. healthy rind coverage from an image data URL.
 * Resolves to { affectedPercentage, healthyPercentage, isEstimate: true }.
 */
export function estimateAffectedArea(imageSrc) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = SAMPLE_SIZE;
        canvas.height = SAMPLE_SIZE;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);

        let fruitPixels = 0;
        let affectedPixels = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const [h, s, v] = rgbToHsv(r, g, b);

          if (isBackgroundPixel(h, s, v)) continue;
          fruitPixels++;
          if (isAffectedPixel(h, s, v)) affectedPixels++;
        }

        if (fruitPixels === 0) {
          resolve({ affectedPercentage: 0, healthyPercentage: 100, isEstimate: true });
          return;
        }

        const affectedPercentage = Number(((affectedPixels / fruitPixels) * 100).toFixed(1));
        const healthyPercentage = Number((100 - affectedPercentage).toFixed(1));
        resolve({ affectedPercentage, healthyPercentage, isEstimate: true });
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error("IMAGE_DECODE_FAILED"));
    img.src = imageSrc;
  });
}
