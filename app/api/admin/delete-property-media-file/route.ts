import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/supabase/require-admin";

import { deletePropertyMediaFiles } from "@/services/admin/properties-service";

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
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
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
