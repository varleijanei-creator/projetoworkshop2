-- RLS: motorcycles
ALTER TABLE public.motorcycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dealer_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "catalog_public_read"
  ON public.motorcycles
  FOR SELECT
  TO anon
  USING (status <> 'Rascunho');

CREATE POLICY "dealers_read_all"
  ON public.motorcycles
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "dealers_insert"
  ON public.motorcycles
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "dealers_update"
  ON public.motorcycles
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "dealers_delete"
  ON public.motorcycles
  FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "dealers_read_own_profile"
  ON public.dealer_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "dealers_update_own_profile"
  ON public.dealer_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'moto-images',
  'moto-images',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "moto_images_public_read"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'moto-images');

CREATE POLICY "moto_images_dealer_upload"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'moto-images');

CREATE POLICY "moto_images_dealer_update"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'moto-images')
  WITH CHECK (bucket_id = 'moto-images');

CREATE POLICY "moto_images_dealer_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'moto-images');
