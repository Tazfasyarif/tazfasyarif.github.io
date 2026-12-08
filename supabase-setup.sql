-- Setup tabel data situs (Tahap 8b). Jalankan di Supabase: SQL Editor. Aman dijalankan ulang.
-- Kalau tabel site_content sudah ada, bagian CREATE dilewati.
create table if not exists public.site_content (
  id         text primary key default 'main',
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;

-- Policy (sudah ada di project ini, ditulis di sini sebagai dokumentasi):
--   "baca publik"  SELECT  using (true)
--   "owner tulis"  INSERT  with check ((auth.jwt() ->> 'email'::text) = 'tazfasyarif9@gmail.com'::text)
--   "owner ubah"   UPDATE  using + with check email yang sama
-- Cek struktur kolom yang sebenarnya:
--   select column_name, data_type, column_default from information_schema.columns where table_name = 'site_content';

-- =====================================================================
-- Tahap 8c: penyimpanan foto dan lagu (Supabase Storage). Jalankan di SQL Editor. Aman dijalankan ulang.
-- Bucket publik "media" (file bisa dibuka siapa saja lewat URL), tapi hanya login owner yang bisa upload, ganti, dan hapus.
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 20971520)   -- 20 MB per file
on conflict (id) do update set public = true, file_size_limit = 20971520;

drop policy if exists "media owner baca"  on storage.objects;
drop policy if exists "media owner tulis" on storage.objects;
drop policy if exists "media owner ubah"  on storage.objects;
drop policy if exists "media owner hapus" on storage.objects;

create policy "media owner baca" on storage.objects for select to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'tazfasyarif9@gmail.com');
create policy "media owner tulis" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'tazfasyarif9@gmail.com');
create policy "media owner ubah" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'tazfasyarif9@gmail.com')
  with check (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'tazfasyarif9@gmail.com');
create policy "media owner hapus" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (auth.jwt() ->> 'email') = 'tazfasyarif9@gmail.com');
