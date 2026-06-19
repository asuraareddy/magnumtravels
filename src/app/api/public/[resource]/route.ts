import { NextRequest, NextResponse } from "next/server";
import { getResourceList, DBStructure } from "@/lib/db-adapter";

const PUBLIC_RESOURCES = [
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

export async function GET(
  request: NextRequest,
  props: Props
) {
  try {
    const { resource } = await props.params;

    if (!PUBLIC_RESOURCES.includes(resource)) {
      return NextResponse.json(
        { error: "Access Denied: Resource is private or invalid" },
        { status: 403 }
      );
    }

    const data = await getResourceList(resource as keyof DBStructure);
    return NextResponse.json(data);
  } catch (error) {
    console.error(`Public GET Resource Error:`, error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
