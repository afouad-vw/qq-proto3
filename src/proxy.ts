// One repository, two sites. SITE_MODE=landing serves only the landing page, at the site's root, with its
// legal pages and the access-request route; the prototype answers 404 there. Without SITE_MODE (the default)
// everything is served, and the prototype stays behind the host's deployment protection.
import { NextResponse, type NextRequest } from "next/server";

const LANDING_PATHS = ["/privacy", "/terms", "/data"];

export function proxy(request: NextRequest) {
  if (process.env.SITE_MODE !== "landing") return NextResponse.next();
  const { pathname } = request.nextUrl;
  if (pathname === "/") return NextResponse.rewrite(new URL("/landing", request.url));
  if (LANDING_PATHS.includes(pathname)) return NextResponse.rewrite(new URL(`/landing${pathname}`, request.url));
  if (pathname.startsWith("/landing") || pathname === "/api/access-request" || pathname === "/robots.txt") return NextResponse.next();
  return new NextResponse("Not found", { status: 404 });
}

export const config = {
  // Static assets, fonts and icons always pass.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
