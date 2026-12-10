/* ============ SETTINGS (edit here) ============ */

// Every timed animation in the site runs on this one interval:
// carousel, flip cards, spotlight cards, receipt, charts, counters, "who can use" steps...
// Change it here and the JS timers update. For the CSS loops, change --cycle in style.css.
export const ANIMATION_MS = 5000;

// '' = same origin (Express serves /api in production, Vite proxies it in dev).
// Set VITE_API_BASE_URL=demo to run the forms without a backend.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';
