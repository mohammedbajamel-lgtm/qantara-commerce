import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE } from "@/i18n/config";

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip Next.js internals, API routes, metadata routes, and static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/favicon.ico" ||
    pathname === "/opengraph-image" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Already locale-prefixed paths pass directly to /[locale]/...
  if (
    pathname === "/en" ||
    pathname.startsWith("/en/") ||
    pathname === "/ar" ||
    pathname.startsWith("/ar/")
  ) {
    return NextResponse.next();
  }

  // Default locale (English) is rewritten internally to /en/... while preserving clean root URLs
  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
