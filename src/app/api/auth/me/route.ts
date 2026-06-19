import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export async function GET(request: NextRequest) {
  try {
    // Handle Logout
    const logout = request.nextUrl.searchParams.get("logout");
    if (logout === "true") {
      const response = NextResponse.json({ success: true, message: "Logged out successfully" });
      response.cookies.delete("admin_token");
      return response;
    }

    const token = request.cookies.get("admin_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      const response = NextResponse.json({ error: "Session expired or invalid" }, { status: 401 });
      response.cookies.delete("admin_token");
      return response;
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        username: decoded.username,
        role: decoded.role,
      },
    });
  } catch (error) {
    console.error("Auth Session API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
