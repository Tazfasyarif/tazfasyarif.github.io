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
