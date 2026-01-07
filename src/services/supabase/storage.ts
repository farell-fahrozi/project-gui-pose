import { supabase } from './client';

const BUCKET_NAME = 'posture-images';

export async function uploadImage(file: File, filename: string): Promise<string | null> {
  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filename, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    console.error('Error uploading image:', error);
    return null;
  }

  const { data: urlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(data.path);

  return urlData.publicUrl;
}

export async function deleteImage(filepath: string): Promise<boolean> {
  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filepath]);

  if (error) {
    console.error('Error deleting image:', error);
    return false;
  }

  return true;
}

export function getPublicUrl(filepath: string): string {
  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filepath);
  return data.publicUrl;
}
