import { NextResponse } from "next/server";

import { uploadPropertyMediaFiles } from "@/app/(admin)/supabase-admin";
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

  // console.log("/api/admin/upload-property-media req", req);

  const { ownerId, file } = await req.json();

  console.log("/api/admin/upload-property-media body: ", {
    ownerId,
    file,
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

    const uploadedFilePath = await uploadPropertyMediaFiles(ownerId, file);

    console.log("/api/admin/upload-property-media property: ", uploadedFilePath);

    if (uploadedFilePath) {
      return new NextResponse(JSON.stringify({ uploadedFilePath: uploadedFilePath }), {
        status: 200,
      });
    } else {
      return new NextResponse(
        JSON.stringify({
          error: { statusCode: 500, message: "uploadedFilePath is not defined" },
        }),
        {
          status: 500,
        }
      );
    }
  } catch (err: any) {
    console.log("/api/admin/upload-property-media error: ", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
