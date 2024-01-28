import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { getPropertiesWithAllRelations } from "@/services/admin/properties-service";

export async function GET(req: Request) {
  if (req.method !== "GET") {
    return new NextResponse("Method Not Allowed", {
      headers: { Allow: "GET" },
      status: 405,
    });
  }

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
