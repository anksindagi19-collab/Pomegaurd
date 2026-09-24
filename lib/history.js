"use client";

// ============================================================================
// PomeGaurd Detection History
// Stored client-side in localStorage. Each entry is a completed scan result.
// ============================================================================

const STORAGE_KEY = "pomegaurd:history";
const MAX_ENTRIES = 40;

function safeParse(json) {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getHistory() {
  if (typeof window === "undefined") return [];
  return safeParse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
}

export function addHistoryEntry(entry) {
  if (typeof window === "undefined") return [];
  const existing = getHistory();
  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    ...entry,
  };
  const updated = [record, ...existing].slice(0, MAX_ENTRIES);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteHistoryEntry(id) {
  if (typeof window === "undefined") return [];
  const updated = getHistory().filter((entry) => entry.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearHistory() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function getDashboardStats() {
  const history = getHistory();
  const total = history.length;
  const healthy = history.filter((h) => h.isHealthy).length;
  const diseased = total - healthy;

  const counts = {};
  history.forEach((h) => {
    if (!h.isHealthy) {
      counts[h.label] = (counts[h.label] || 0) + 1;
    }
  });
  const mostDetected =
    Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

  return {
    total,
    healthy,
    diseased,
    mostDetected,
    recent: history.slice(0, 5),
  };
}
