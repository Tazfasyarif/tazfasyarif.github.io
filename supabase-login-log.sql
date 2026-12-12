-- Riwayat login dashboard owner. Jalankan SEKALI di Supabase: SQL Editor > New query > Run.
-- Aman dijalankan ulang (idempotent).

create table if not exists public.login_log (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  status text not null default 'ok' check (status in ('ok','failed')),
  event text not null default 'login',
  email text,
  method text,
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  ended_at timestamptz,
  end_reason text,
  revoked_at timestamptz,
  ip text,
  ip_chain text,
  country text,
  region text,
  city text,
  isp text,
  browser text,
  os text,
  device_type text,
  device_model text,
  device_id text,
  ua text,
  info jsonb not null default '{}'::jsonb
);

create index if not exists login_log_created_idx on public.login_log (created_at desc);
create index if not exists login_log_session_idx on public.login_log (session_id);

create or replace function public.login_log_is_owner() returns boolean
language sql stable as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'tazfasyarif9@gmail.com'
$$;

-- IP diambil di SERVER dari header request (tidak bisa dipalsukan dari browser).
create or replace function public.login_log_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  h jsonb;
  fwd text;
begin
  begin
    h := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then
    h := null;
  end;

  new.id := gen_random_uuid();
  new.created_at := now();
  new.last_seen := now();
  new.ended_at := null;
  new.revoked_at := null;
  new.end_reason := null;
  new.ip := null;
  new.ip_chain := null;
  new.info := coalesce(new.info, '{}'::jsonb);

  if h is not null then
    fwd := h ->> 'x-forwarded-for';
    new.ip := nullif(trim(coalesce(h ->> 'cf-connecting-ip', split_part(coalesce(fwd, ''), ',', 1))), '');
    new.ip_chain := left(fwd, 300);
    if new.country is null then
      new.country := h ->> 'cf-ipcountry';
    end if;
    new.info := new.info || jsonb_build_object('server_ua', left(h ->> 'user-agent', 400));
  end if;

  new.session_id := left(new.session_id, 80);
  new.email := left(new.email, 120);
  new.method := left(new.method, 80);
  new.ua := left(new.ua, 500);
  new.browser := left(new.browser, 60);
  new.os := left(new.os, 60);
  new.device_model := left(new.device_model, 80);
  new.device_id := left(new.device_id, 80);
  new.country := left(new.country, 80);
  new.region := left(new.region, 80);
  new.city := left(new.city, 80);
  new.isp := left(new.isp, 120);

  if pg_column_size(new.info) > 4000 then
    new.info := jsonb_build_object('truncated', true);
  end if;

  return new;
end $$;

drop trigger if exists login_log_bi on public.login_log;
create trigger login_log_bi before insert on public.login_log
  for each row execute function public.login_log_before_insert();

-- Percobaan gagal ditulis tanpa login, jadi dibatasi 200 baris terbaru supaya tidak bisa dipenuhi spam.
create or replace function public.login_log_after_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'failed' then
    delete from public.login_log
    where status = 'failed'
      and id in (
        select id from public.login_log
        where status = 'failed'
        order by created_at desc
        offset 200
      );
  end if;
  return null;
end $$;

drop trigger if exists login_log_ai on public.login_log;
create trigger login_log_ai after insert on public.login_log
  for each row execute function public.login_log_after_insert();

alter table public.login_log enable row level security;

drop policy if exists login_log_insert_failed on public.login_log;
create policy login_log_insert_failed on public.login_log
  for insert to anon, authenticated
  with check (status = 'failed');

drop policy if exists login_log_insert_owner on public.login_log;
create policy login_log_insert_owner on public.login_log
  for insert to authenticated
  with check (public.login_log_is_owner());

drop policy if exists login_log_select_owner on public.login_log;
create policy login_log_select_owner on public.login_log
  for select to authenticated
  using (public.login_log_is_owner());

drop policy if exists login_log_update_owner on public.login_log;
create policy login_log_update_owner on public.login_log
  for update to authenticated
  using (public.login_log_is_owner())
  with check (public.login_log_is_owner());

drop policy if exists login_log_delete_owner on public.login_log;
create policy login_log_delete_owner on public.login_log
  for delete to authenticated
  using (public.login_log_is_owner());

grant insert on public.login_log to anon;
grant select, insert, update, delete on public.login_log to authenticated;
