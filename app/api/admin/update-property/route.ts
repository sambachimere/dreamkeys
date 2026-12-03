import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/supabase/require-admin";
import { updateProperty } from "@/services/admin/properties-service";

export async function POST(req: Request) {
  if (req.method !== "POST") {
    return new NextResponse("Method Not Allowed", {
      headers: { Allow: "POST" },
      status: 405,
    });
  }

  const { property } = await req.json();

  // console.log("/api/admin/update-property body: ", {
  //   property,
  // });

  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const updatedProperty = await updateProperty({
      property: property,
    });

    console.log("/api/admin/update-property property: ", property);

    if (updatedProperty) {
      return new NextResponse(JSON.stringify({ updatedProperty: updatedProperty }), {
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
    console.log("/api/admin/update-property error: ", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
