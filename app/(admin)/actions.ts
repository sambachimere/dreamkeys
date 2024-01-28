"use server";

import { deletePropertyMediaFiles } from "@/services/admin/properties-service";
import { revalidatePath } from "next/cache";

export async function deletePropertyImage(imageFilePath) {
  // console.log("admin actions deletePropertyImage -> imageFilePath", imageFilePath);

  try {
    // TODO: check if user is admin : @dreamkeys.com && role

    await deletePropertyMediaFiles(imageFilePath);

    revalidatePath("/admin/properties");
  } catch (err) {
    console.error("admin actions deletePropertyImage error: ", err);
    throw err;
  }
}
