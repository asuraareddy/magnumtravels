import { NextRequest, NextResponse } from "next/server";
import { updateResourceItem, deleteResourceItem, DBStructure } from "@/lib/db-adapter";
import { verifyToken } from "@/lib/jwt";

const SECURED_RESOURCES = [
  "banners",
  "destinations",
  "services",
  "offers",
  "faqs",
  "testimonials",
  "gallery",
  "blogs",
];

type Props = {
  params: Promise<{ resource: string; id: string }>;
};

// Check admin/editor authentication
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
    const { resource, id } = await props.params;

    const user = authenticate(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!SECURED_RESOURCES.includes(resource)) {
      return NextResponse.json({ error: "Invalid resource type" }, { status: 400 });
    }

    const body = await request.json();
    const updated = await updateResourceItem(resource as keyof DBStructure, id, body);
    
    if (!updated) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, item: updated });
  } catch (error) {
    console.error("Admin PUT Resource error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  props: Props
) {
  try {
    const { resource, id } = await props.params;

    const user = authenticate(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!SECURED_RESOURCES.includes(resource)) {
      return NextResponse.json({ error: "Invalid resource type" }, { status: 400 });
    }

    const deleted = await deleteResourceItem(resource as keyof DBStructure, id);
    if (!deleted) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Item deleted successfully" });
  } catch (error) {
    console.error("Admin DELETE Resource error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
