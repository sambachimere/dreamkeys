import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/supabase/require-admin";
import { uploadPropertyMediaFiles } from "@/services/admin/properties-service";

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
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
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
        },
      );
    }
  } catch (err: any) {
    console.log("/api/admin/upload-property-media error: ", err);
    return new NextResponse(JSON.stringify(err), { status: 500 });
  }
}
