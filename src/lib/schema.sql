-- Create the posts table
CREATE TABLE posts (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT,
  tags TEXT,
  category TEXT,
  image_url TEXT,
  status TEXT DEFAULT 'draft'
);

-- Create a bucket for post images
INSERT INTO storage.buckets (id, name, public)
VALUES ('post_images', 'post_images', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Create a policy that allows uploading images to the 'post_images' bucket
CREATE POLICY "Allow authenticated users to upload images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'post_images');

-- Create a policy that allows anyone to view images in the 'post_images' bucket
CREATE POLICY "Allow public read access to images"
ON storage.objects FOR SELECT
USING (bucket_id = 'post_images');
