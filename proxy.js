import { NextResponse } from "next/server";

const VALID_PATHS = new Set([
  "/",
  "/about",
  "/experience",
  "/projects",
  "/contact",
  "/404",
  "/sitemap.xml",
  "/robots.txt",
  "/icon.png",
  "/apple-icon.png",
  "/favicon.ico",
  "/Himanshu-Ramavat-CV.pdf",
  "/og.jpg",
  "/awards/employee-of-the-month.png",
]);

/**
 * Redirects unavailable URLs directly to the dedicated `/404` route before rendering.
 */
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (VALID_PATHS.has(normalized)) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/404", request.url), 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
