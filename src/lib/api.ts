import "server-only";
import { API_URL } from "./config";
import { getToken } from "./auth";
import { asRecord } from "./json";

export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors?: Record<string, string[]>;

  constructor(message: string, status: number, fieldErrors?: Record<string, string[]>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  /** Adjunta el Bearer token leído de la cookie httpOnly */
  auth?: boolean;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
}

function parseFieldErrors(value: unknown): Record<string, string[]> | undefined {
  const raw = asRecord(value);
  const out: Record<string, string[]> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (Array.isArray(val)) out[key] = val.map(String);
    else if (typeof val === "string") out[key] = [val];
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/** Cliente fetch tipado para la API. Solo se ejecuta en el servidor. */
export async function apiFetch(path: string, options: ApiOptions = {}): Promise<unknown> {
  const headers = new Headers({ Accept: "application/json" });
  if (options.body !== undefined) headers.set("Content-Type", "application/json");

  if (options.auth) {
    const token = await getToken();
    if (!token) throw new ApiError("Debes iniciar sesión para continuar.", 401);
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: options.cache,
      next: options.next,
    });
  } catch {
    throw new ApiError("No se pudo conectar con el servidor. Intenta de nuevo en unos segundos.", 503);
  }

  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const body = asRecord(data);
    const message =
      typeof body.message === "string" && body.message.length > 0
        ? body.message
        : `La API respondió con el error ${response.status}.`;
    throw new ApiError(message, response.status, parseFieldErrors(body.errors));
  }

  return data;
}
