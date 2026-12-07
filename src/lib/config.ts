export const COOKIE_NAME = "kodigo_token";
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 días

export const API_URL = (process.env.API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
export const APP_URL = (process.env.APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

function safeOrigin(url: string): string {
  try {
    return new URL(url).origin;
  } catch {
    return "http://localhost:8000";
  }
}

/** Origen de la API (sin /api). Sirve para resolver rutas de imagen relativas. */
export const API_ORIGIN = safeOrigin(API_URL);
