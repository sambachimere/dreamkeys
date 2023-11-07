import { NextResponse } from "next/server";

import { getPropertiesByIdWithAllRelations } from "@/app/(admin)/supabase-admin";
import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";
import { cookies } from "next/headers";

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
