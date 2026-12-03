import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/supabase/require-admin";
import { getPropertiesByIdWithAllRelations } from "@/services/admin/properties-service";

export async function GET(req: Request) {
  if (req.method !== "GET") {
    return new NextResponse("Method Not Allowed", {
      headers: { Allow: "GET" },
      status: 405,
    });
  }

  const { searchParams } = new URL(req.url);

  const propertyId = searchParams.get("propertyId");

  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const property = await getPropertiesByIdWithAllRelations({
      propertyId: Number(propertyId),
    });

    // console.log("/api/admin/get-property property", property);

    return NextResponse.json(property);
    // return new NextResponse(JSON.stringify(properties), {
    //   status: 200,
    // });
  } catch (err: any) {
    console.log("/api/admin/get-property error", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
