import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/supabase/require-admin";
import { getPublicPropertyVirtualVisitsFromStorage } from "@/services/admin/properties-service";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";

export type HandlePropertyVirtualVisitsGETParams = {
  propertyId: string;
};
export type HandlePropertyVirtualVisitsGET = PublicMediaFile[];
/**
 * GET /api/admin/handle-property-virtual-visits
 * @params HandlePropertyVirtualVisitsGETParams
 * @returns HandlePropertyVirtualVisitsGET
 */
export async function GET(request: NextRequest) {
  console.log(`/api/admin/handle-property-virtual-visits GET request`, request);
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      return adminCheck.response;
    }

    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get("propertyId");

    const storageVirtualVisitMedias = await getPublicPropertyVirtualVisitsFromStorage(Number(propertyId));

    return NextResponse.json(storageVirtualVisitMedias);
  } catch (error) {
    console.error(`/api/admin/handle-property-virtual-visits GET error: `, error);
    return new NextResponse(JSON.stringify(error), { status: 500 });
  }
}

/**
 * POST /api/admin/handle-property-virtual-visits
 * TODO implement POST if needed
 */
export async function POST(request: NextRequest) {
  const adminCheck = await requireAdmin();
  if (!adminCheck.authorized) {
    return adminCheck.response;
  }

  console.log(`/api/admin/handle-property-virtual-visits POST request`, request);
  return new NextResponse("Not Implemented", { status: 501 });
}

/**
 * DELETE /api/admin/handle-property-virtual-visits
 * TODO implement DELETE if needed
 */
// export type handlePropertyVirtualVisitsDELETEParams = {
//   filePath: string;
// };
// export type handlePropertyVirtualVisitsDELETE = {
//   deletedFilePath: string;
// };
// export async function DELETE(request: NextRequest) {
//   console.log(`/api/admin/handle-property-virtual-visits DELETE request`, request);
//   try {
//     const { filePath }: handlePropertyVirtualVisitsDELETEParams = await request.json();

//     // const uploadedFilePath = await uploadPropertyMediaFiles(ownerId, file);
//     await deletePropertyMediaFiles(filePath);
//     // console.log("/api/admin/delete-property-media property: ", file);

//     const response: handlePropertyVirtualVisitsDELETE = {
//       deletedFilePath: filePath,
//     };

//     return new NextResponse(
//       JSON.stringify(response), //
//       {
//         status: 200,
//       },
//     );
//   } catch (err: any) {
//     console.error(`/api/admin/handle-property-virtual-visits DELETE error: `, err);
//     return new NextResponse(JSON.stringify(err), { status: 500 });
//   }
// }
