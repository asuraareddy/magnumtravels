import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect administrative dashboard pages
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("admin_token")?.value;

    // Allow access to login page
    if (pathname === "/admin/login") {
      if (token && !isTokenExpired(token)) {
        // Redirect logged-in admin to dashboard
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      return NextResponse.next();
    }

    // Require token for all other admin pages
    if (!token || isTokenExpired(token)) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      // Clear invalid token if it exists
      response.cookies.delete("admin_token");
      return response;
    }
  }

  return NextResponse.next();
}

/**
 * Checks if a JWT token is expired without verifying signature (Edge-safe)
 */
function isTokenExpired(token: string): boolean {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return true;

    // Decode base64 payload
    const payloadJson = atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"));
    const payload = JSON.parse(payloadJson);

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return true; // Expired
    }
    return false;
  } catch (e) {
    return true; // Invalid format
  }
}

// Apply middleware to admin routes
export const config = {
  matcher: ["/admin/:path*"],
};
