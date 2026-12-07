import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME } from "@/lib/config";

/** Route Handler: cierra sesión borrando la cookie httpOnly. */
export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/products", request.url), 303);
  response.cookies.delete(COOKIE_NAME);
  return response;
}
