import { NextRequest, NextResponse } from "next/server";
import { updateResourceItem, deleteResourceItem } from "@/lib/db-adapter";
import { verifyToken } from "@/lib/jwt";

type Props = {
  params: Promise<{ id: string }>;
};

function authenticate(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function PUT(
  request: NextRequest,
  props: Props
) {
  try {
    const { id } = await props.params;

    const user = authenticate(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { status } = body;

    if (status && !["New", "Contacted", "Completed", "Cancelled"].includes(status)) {
      return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
    }

    const updated = await updateResourceItem("leads", id, body);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (error) {
    console.error("Admin PUT Lead error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  props: Props
) {
  try {
    const { id } = await props.params;

    const user = authenticate(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const deleted = await deleteResourceItem("leads", id);
    if (!deleted) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Lead deleted successfully" });
  } catch (error) {
    console.error("Admin DELETE Lead error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
