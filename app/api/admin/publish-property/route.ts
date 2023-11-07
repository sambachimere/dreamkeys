import { NextResponse } from "next/server";

import { publishProperty } from "@/app/(admin)/supabase-admin";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";
import { cookies } from "next/headers";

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
    // TODO: check if user is admin : @dreamkeys.com && role
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // console.log("/api/admin/get-properties user", user);

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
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
        }
      );
    }
  } catch (err: any) {
    console.log("/api/admin/publish-property error: ", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
