import { supabase } from "@/lib/supabase";

const BUCKET = "moto-images";

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  jpe: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

export function getMotoImagePublicUrl(filename: string): string {
  const base = import.meta.env.VITE_SUPABASE_URL;
  return `${base}/storage/v1/object/public/${BUCKET}/${filename}`;
}

export async function uploadMotoImage(motoId: string, file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const filename = `${motoId}.${ext}`;
  const contentType = file.type || MIME_BY_EXT[ext] || "image/jpeg";

  const { error } = await supabase.storage.from(BUCKET).upload(filename, file, {
    upsert: true,
    contentType,
    cacheControl: "3600",
  });

  if (error) throw error;
  return getMotoImagePublicUrl(filename);
}
