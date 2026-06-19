import { NextRequest, NextResponse } from "next/server";
import { getResourceList, createResourceItem, DBStructure } from "@/lib/db-adapter";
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
  params: Promise<{ resource: string }>;
};

// Check admin/editor authentication
function authenticate(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function GET(
  request: NextRequest,
  props: Props
) {
  try {
    const { resource } = await props.params;

    const user = authenticate(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!SECURED_RESOURCES.includes(resource)) {
      return NextResponse.json({ error: "Invalid resource type" }, { status: 400 });
    }

    const data = await getResourceList(resource as keyof DBStructure);
    return NextResponse.json(data);
  } catch (error) {
    console.error("Admin GET Resource error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  props: Props
) {
  try {
    const { resource } = await props.params;

    const user = authenticate(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!SECURED_RESOURCES.includes(resource)) {
      return NextResponse.json({ error: "Invalid resource type" }, { status: 400 });
    }

    const body = await request.json();
    const createdItem = await createResourceItem(resource as keyof DBStructure, body);
    
    return NextResponse.json({ success: true, item: createdItem });
  } catch (error) {
    console.error("Admin POST Resource error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
