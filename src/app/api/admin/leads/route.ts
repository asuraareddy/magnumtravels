import { NextRequest, NextResponse } from "next/server";
import { getResourceList } from "@/lib/db-adapter";
import { verifyToken } from "@/lib/jwt";

function authenticate(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function GET(request: NextRequest) {
  try {
    const user = authenticate(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const leads = await getResourceList("leads");
    // Sort leads by date and time descending (newest first)
    const sortedLeads = [...leads].sort((a, b) => {
      const dateTimeA = new Date(`${a.date}T${a.time}`).getTime();
      const dateTimeB = new Date(`${b.date}T${b.time}`).getTime();
      return dateTimeB - dateTimeA;
    });

    return NextResponse.json(sortedLeads);
  } catch (error) {
    console.error("Admin GET Leads error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
