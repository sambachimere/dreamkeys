import { NextResponse } from "next/server";

import { deletePropertyMediaFiles } from "@/app/(admin)/supabase-admin";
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

  // console.log("/api/admin/delete-property-media req", req);

  const { filePath } = await req.json();

  // console.log("/api/admin/delete-property-media body: ", {
  //   file,
  // });

  try {
    // TODO: check if user is admin : @dreamkeys.com && role
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // const uploadedFilePath = await uploadPropertyMediaFiles(ownerId, file);
    await deletePropertyMediaFiles(filePath);

    // console.log("/api/admin/delete-property-media property: ", file);
    return new NextResponse(JSON.stringify({ deletedFilePath: filePath }), {
      status: 200,
    });
  } catch (err: any) {
    console.log("/api/admin/delete-property-media error: ", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
