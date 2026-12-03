import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/supabase/require-admin";
import { publishProperty } from "@/services/admin/properties-service";

export async function POST(req: Request) {
  if (req.method !== "POST") {
    return new NextResponse("Method Not Allowed", {
      headers: { Allow: "POST" },
      status: 405,
    });
  }

  const { propertyId, publish } = await req.json();

  console.log("/api/admin/publish-property body: ", {
    propertyId,
    publish,
  });

  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const property = await publishProperty({
      propertyId: Number(propertyId),
      publish: Boolean(publish),
    });

    // console.log("/api/admin/publish-property property: ", property);

    if (property) {
      return new NextResponse(JSON.stringify({ property: property }), {
        status: 200,
      });
    } else {
      return new NextResponse(
        JSON.stringify({
          error: { statusCode: 500, message: "property is not defined" },
        }),
        {
          status: 500,
        },
      );
    }
  } catch (err: any) {
    console.log("/api/admin/publish-property error: ", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
