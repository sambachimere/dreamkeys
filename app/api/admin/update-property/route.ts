import { NextResponse } from "next/server";

import { updateProperty } from "@/app/(admin)/supabase-admin";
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

  const { property } = await req.json();

  // console.log("/api/admin/update-property body: ", {
  //   property,
  // });

  try {
    // TODO: check if user is admin : @dreamkeys.com && role
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // console.log("/api/admin/update-property user", user);

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const updatedProperty = await updateProperty({
      property: property,
    });

    // console.log("/api/admin/update-property property: ", property);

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
        }
      );
    }
  } catch (err: any) {
    console.log("/api/admin/update-property error: ", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
