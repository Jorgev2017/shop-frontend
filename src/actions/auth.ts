"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ApiError, apiFetch } from "@/lib/api";
import { setToken } from "@/lib/auth";
import { ENDPOINTS } from "@/lib/endpoints";
import { extractToken } from "@/lib/normalize";
import type { FormState } from "@/lib/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

/** Evita open-redirects: solo rutas internas. */
function safeNext(value: string): string {
  return value.startsWith("/") && !value.startsWith("//") ? value : "/products";
}

function toState(error: unknown): FormState {
  if (error instanceof ApiError) return { error: error.message, fieldErrors: error.fieldErrors };
  return { error: "Ocurrió un error inesperado. Intenta de nuevo." };
}

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = field(formData, "email");
  const password = formData.get("password");
  const next = safeNext(field(formData, "next"));

  const fieldErrors: Record<string, string[]> = {};
  if (!EMAIL_RE.test(email)) fieldErrors.email = ["Escribe un correo válido."];
  if (typeof password !== "string" || password.length === 0) fieldErrors.password = ["Escribe tu contraseña."];
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  try {
    const data = await apiFetch(ENDPOINTS.login, { method: "POST", body: { email, password } });
    const token = extractToken(data);
    if (!token) return { error: "La API no devolvió un token. Revisa la respuesta de /login en Swagger." };
    await setToken(token);
  } catch (error) {
    return toState(error);
  }

  revalidatePath("/", "layout");
  redirect(next); // fuera del try/catch: redirect() funciona lanzando una excepción interna
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = field(formData, "name");
  const email = field(formData, "email");
  const password = formData.get("password");
  const confirmation = formData.get("password_confirmation");
  const next = safeNext(field(formData, "next"));

  const fieldErrors: Record<string, string[]> = {};
  if (name.length < 2) fieldErrors.name = ["Escribe tu nombre."];
  if (!EMAIL_RE.test(email)) fieldErrors.email = ["Escribe un correo válido."];
  if (typeof password !== "string" || password.length < 8) fieldErrors.password = ["Mínimo 8 caracteres."];
  else if (password !== confirmation) fieldErrors.password_confirmation = ["Las contraseñas no coinciden."];
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  try {
    const registered = await apiFetch(ENDPOINTS.register, {
      method: "POST",
      body: { name, email, password, password_confirmation: confirmation },
    });
    // Algunas APIs devuelven el token al registrarse; si no, iniciamos sesión nosotros.
    let token = extractToken(registered);
    if (!token) {
      token = extractToken(await apiFetch(ENDPOINTS.login, { method: "POST", body: { email, password } }));
    }
    if (!token) return { error: "Cuenta creada, pero no se recibió token. Inicia sesión manualmente." };
    await setToken(token);
  } catch (error) {
    return toState(error);
  }

  revalidatePath("/", "layout");
  redirect(next);
}
