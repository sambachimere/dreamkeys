import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/require-admin";
import { getPublicPropertyVideosFromStorage } from "@/services/admin/properties-service";
import { PropertyVideo } from "@/types/database/Properties/property-medias/PropertyVideo";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";

export type HandlePropertyVideosGETParams = {
  propertyId: string;
};
export type HandlePropertyVideosGET = PublicMediaFile[];
/**
 * GET /api/admin/handle-property-videos
 * @params HandlePropertyVideosGETParams
 * @returns HandlePropertyVideosGET
 */
export async function GET(request: NextRequest) {
  console.log(`/api/admin/handle-property-videos GET request`, request);
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get("propertyId");

    const storageVideoMedias = await getPublicPropertyVideosFromStorage(Number(propertyId));

    return NextResponse.json(storageVideoMedias);
  } catch (error) {
    console.error(`/api/admin/handle-property-videos GET error: `, error);
    return new NextResponse(JSON.stringify(error), { status: 500 });
  }
}

/**
 * POST /api/admin/handle-property-videos
 * TODO implement POST if needed
 */
export async function POST(request: NextRequest) {
  const adminCheck = await requireAdmin();
  if (!adminCheck.authorized) {
    return adminCheck.response;
  }

  console.log(`/api/admin/handle-property-videos POST request`, request);
  return new NextResponse("Not Implemented", { status: 501 });
}

/**
 * DELETE /api/admin/handle-property-videos
 * TODO implement DELETE if needed
 */
// export type handlePropertyVideosDELETEParams = {
//   filePath: string;
// };
// export type handlePropertyVideosDELETE = {
//   deletedFilePath: string;
// };
// export async function DELETE(request: NextRequest) {
//   console.log(`/api/admin/handle-property-videos DELETE request`, request);
//   try {
//     const { filePath }: handlePropertyVideosDELETEParams = await request.json();

//     // const uploadedFilePath = await uploadPropertyMediaFiles(ownerId, file);
//     await deletePropertyMediaFiles(filePath);
//     // console.log("/api/admin/delete-property-media property: ", file);

//     const response: handlePropertyVideosDELETE = {
//       deletedFilePath: filePath,
//     };

//     return new NextResponse(
//       JSON.stringify(response), //
//       {
//         status: 200,
//       },
//     );
//   } catch (err: any) {
//     console.error(`/api/admin/handle-property-videos DELETE error: `, err);
//     return new NextResponse(JSON.stringify(err), { status: 500 });
//   }
// }
