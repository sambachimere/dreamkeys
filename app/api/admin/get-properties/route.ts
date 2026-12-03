import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/supabase/require-admin";
import { getPropertiesWithAllRelations } from "@/services/admin/properties-service";

export async function GET(req: Request) {
  if (req.method !== "GET") {
    return new NextResponse("Method Not Allowed", {
      headers: { Allow: "GET" },
      status: 405,
    });
  }

  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const properties = await getPropertiesWithAllRelations();

    // console.log("/api/admin/get-properties", properties);

    return NextResponse.json(properties);
    // return new NextResponse(JSON.stringify(properties), {
    //   status: 200,
    // });
  } catch (err: any) {
    console.log(err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
