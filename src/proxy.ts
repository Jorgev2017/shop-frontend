import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME } from "@/lib/config";

const PROTECTED = ["/checkout", "/orders"];
const GUEST_ONLY = ["/login", "/register"];

const matches = (pathname: string, bases: string[]) =>
  bases.some((base) => pathname === base || pathname.startsWith(`${base}/`));

/** Next.js 16: `proxy.ts` reemplaza a `middleware.ts`. Protege rutas leyendo la cookie httpOnly. */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = request.cookies.has(COOKIE_NAME);

  if (matches(pathname, PROTECTED) && !hasSession) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }

  if (matches(pathname, GUEST_ONLY) && hasSession) {
    return NextResponse.redirect(new URL("/products", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/checkout/:path*", "/orders/:path*", "/login", "/register"],
};
