import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("admin_token")?.value;

  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginRoute = pathname === "/admin/login";

  // Allow public website routes.
  if (!isAdminRoute) {
    return NextResponse.next();
  }

  // Redirect authenticated users away from login.
  if (isLoginRoute && token) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }

  // Allow unauthenticated users to access login.
  if (isLoginRoute) {
    return NextResponse.next();
  }

  // Protect all other admin routes.
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
