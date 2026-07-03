-- Allow anonymous (no-auth MVP) uploads into the public record-images bucket.
-- storage.objects has RLS enabled by default on the Supabase platform (unlike
-- our hand-written app tables in 0001_init.sql); this adds the missing INSERT
-- policy so the anon key can upload food record photos.
-- Read access does not need a policy here: the bucket's `public` flag already
-- serves objects via the /storage/v1/object/public/... endpoint without an
-- RLS check.

create policy "record_images_anon_insert"
on storage.objects
for insert
to anon
with check (bucket_id = 'record-images');
