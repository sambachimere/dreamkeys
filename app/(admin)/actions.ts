'use server';

import { requireAdmin } from '@/lib/supabase/require-admin';
import { deletePropertyMediaFiles } from '@/services/admin/properties-service';
import { revalidatePath } from 'next/cache';

export async function deletePropertyImage(imageFilePath) {
  // console.log("admin actions deletePropertyImage -> imageFilePath", imageFilePath);
  try {
    const adminCheck = await requireAdmin();
    if (!adminCheck.authorized) {
      throw new Error('Unauthorized');
    }

    await deletePropertyMediaFiles(imageFilePath);

    revalidatePath('/admin/properties');
  } catch (err) {
    console.error('admin actions deletePropertyImage error: ', err);
    throw err;
  }
}
