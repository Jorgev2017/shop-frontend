import "server-only";
import { cookies } from "next/headers";
import { COOKIE_MAX_AGE, COOKIE_NAME } from "./config";

/** El token vive SOLO en una cookie httpOnly: JavaScript del navegador nunca lo ve. */
export async function getToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value ?? null;
}

export async function setToken(token: string): Promise<void> {
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

export async function isAuthenticated(): Promise<boolean> {
  return (await getToken()) !== null;
}
