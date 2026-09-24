"use client";

import * as tf from "@tensorflow/tfjs";
import { CLASS_LABELS, LOW_CONFIDENCE_THRESHOLD, getDiseaseInfo } from "./diseaseData";

const IMAGE_SIZE = 224;
const MODEL_URL = "/model/model.json";

let cachedModelPromise = null;

/**
 * Loads the TF.js graph model once and reuses it for subsequent calls.
 */
export function loadDiseaseModel() {
  if (!cachedModelPromise) {
    cachedModelPromise = (async () => {
      await tf.ready();
      return tf.loadGraphModel(MODEL_URL);
    })();
  }
  return cachedModelPromise;
}

/**
 * Runs inference on an image data URL and returns a sorted list of
 * { label, probability, percentage, info } plus a convenience `top` field.
 */
export async function predictDisease(model, imageSrc) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error("IMAGE_DECODE_FAILED"));
    img.src = imageSrc;
  });

  const canvas = document.createElement("canvas");
  canvas.width = IMAGE_SIZE;
  canvas.height = IMAGE_SIZE;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, IMAGE_SIZE, IMAGE_SIZE);

  const tensor = tf.tidy(() => {
    const pixels = tf.browser.fromPixels(canvas);
    // Raw [0, 255] values — the EfficientNetB0 backbone has built-in preprocessing.
    return pixels.toFloat().expandDims(0);
  });

  let output;
  let probabilities;
  try {
    output = model.predict(tensor);
    probabilities = await output.data();
  } finally {
    tensor.dispose();
    if (output) output.dispose();
  }

  const results = CLASS_LABELS.map((label, i) => ({
    label,
    probability: probabilities[i],
    percentage: Number((probabilities[i] * 100).toFixed(1)),
    info: getDiseaseInfo(label),
  })).sort((a, b) => b.probability - a.probability);

  const top = results[0];

  return {
    results,
    top,
    isLowConfidence: top.percentage < LOW_CONFIDENCE_THRESHOLD,
  };
}

export { IMAGE_SIZE, LOW_CONFIDENCE_THRESHOLD };
