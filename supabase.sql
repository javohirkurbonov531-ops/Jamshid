create extension if not exists pgcrypto;

create table if not exists public.shop_settings (
  id integer primary key check (id = 1),
  is_open boolean not null default true,
  card_number text not null default '',
  updated_at timestamptz not null default now()
);

insert into public.shop_settings (id, is_open, card_number)
values (1, true, '')
on conflict (id) do nothing;

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  service text not null check (service in (
    'modern_adult', 'modern_child', 'simple', 'wash_once', 'wash_twice',
    'beard', 'edge', 'child', 'face', 'other'
  )),
  status text not null default 'waiting' check (status in ('waiting', 'ready', 'paid', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists appointments_status_created_at_idx
  on public.appointments (status, created_at);

create table if not exists public.booking_secrets (
  appointment_id uuid primary key references public.appointments(id) on delete cascade,
  cancel_token_hash text not null,
  payment_code text not null unique,
  device_key text
);

create index if not exists booking_secrets_device_key_idx
  on public.booking_secrets (device_key);

alter table public.shop_settings enable row level security;
alter table public.appointments enable row level security;
alter table public.booking_secrets enable row level security;

drop policy if exists "Public can read shop settings" on public.shop_settings;
create policy "Public can read shop settings"
  on public.shop_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can update shop settings" on public.shop_settings;
create policy "Admins can update shop settings"
  on public.shop_settings for update
  to authenticated
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false))
  with check (coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false));

drop policy if exists "Public can read waiting appointments" on public.appointments;
create policy "Public can read waiting appointments"
  on public.appointments for select
  to anon, authenticated
  using (
    status = 'waiting'
    or coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
  );

drop policy if exists "Admins can add appointments" on public.appointments;
create policy "Admins can add appointments"
  on public.appointments for insert
  to authenticated
  with check (coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false));

drop policy if exists "Admins can update appointments" on public.appointments;
create policy "Admins can update appointments"
  on public.appointments for update
  to authenticated
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false))
  with check (coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false));

drop policy if exists "Admins can delete appointments" on public.appointments;
create policy "Admins can delete appointments"
  on public.appointments for delete
  to authenticated
  using (coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false));

revoke all on public.booking_secrets from public, anon, authenticated;
revoke all on public.appointments from public;
revoke all on public.shop_settings from public;
revoke insert, update, delete on public.appointments from anon, authenticated;
grant select on public.appointments to anon, authenticated;
grant insert, update, delete on public.appointments to authenticated;
grant select on public.shop_settings to anon, authenticated;
grant update on public.shop_settings to authenticated;

create or replace function public.create_booking(p_name text, p_service text, p_device_key text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_name text := btrim(p_name);
  v_id uuid;
  v_token text;
  v_code text;
  v_position integer;
  v_card_number text;
  v_is_open boolean;
begin
  if v_name is null or char_length(v_name) < 1 or char_length(v_name) > 60 then
    raise exception using message = 'Invalid name', errcode = 'P0001';
  end if;
  if p_service is null or p_service not in (
    'modern_adult', 'modern_child', 'simple', 'wash_once', 'wash_twice',
    'beard', 'edge', 'child', 'face', 'other'
  ) then
    raise exception using message = 'Invalid service', errcode = 'P0001';
  end if;
  if p_device_key is null or p_device_key !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    raise exception using message = 'Invalid device key', errcode = 'P0001';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_device_key, 0));
  select is_open, card_number into v_is_open, v_card_number
  from public.shop_settings where id = 1 for update;
  if not found or not v_is_open then
    raise exception using message = 'The shop is closed', errcode = 'P0001';
  end if;
  if exists (
    select 1
    from public.booking_secrets s
    join public.appointments a on a.id = s.appointment_id
    where s.device_key = p_device_key and a.status = 'waiting'
  ) then
    raise exception using message = 'This device already has an active booking', errcode = 'P0001';
  end if;

  select count(*) + 1 into v_position
  from public.appointments where status = 'waiting';
  insert into public.appointments (name, service) values (v_name, p_service)
  returning id into v_id;

  v_token := encode(extensions.gen_random_bytes(24), 'hex');
  loop
    v_code := upper(substr(encode(extensions.gen_random_bytes(5), 'hex'), 1, 8));
    exit when not exists (select 1 from public.booking_secrets where payment_code = v_code);
  end loop;
  insert into public.booking_secrets (appointment_id, cancel_token_hash, payment_code, device_key)
  values (v_id, encode(extensions.digest(v_token, 'sha256'), 'hex'), v_code, p_device_key);

  return jsonb_build_object(
    'appointment_id', v_id,
    'cancel_token', v_token,
    'payment_code', v_code,
    'card_number', coalesce(v_card_number, ''),
    'queue_position', v_position
  );
end;
$$;

create or replace function public.cancel_booking(p_appointment_id uuid, p_cancel_token text)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_rows integer;
begin
  if p_appointment_id is null or p_cancel_token is null or char_length(p_cancel_token) < 32 then
    return false;
  end if;
  update public.appointments a
  set status = 'cancelled'
  where a.id = p_appointment_id
    and a.status = 'waiting'
    and exists (
      select 1 from public.booking_secrets s
      where s.appointment_id = a.id
        and s.cancel_token_hash = encode(extensions.digest(p_cancel_token, 'sha256'), 'hex')
    );
  get diagnostics v_rows = row_count;
  return v_rows > 0;
end;
$$;

create or replace function public.admin_add_booking(p_name text, p_service text)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public, extensions
as $$
declare
  v_name text := btrim(p_name);
  v_id uuid;
  v_code text;
begin
  if not coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false) then
    raise exception using message = 'Administrator access required', errcode = '42501';
  end if;
  if v_name is null or char_length(v_name) < 1 or char_length(v_name) > 60 then
    raise exception using message = 'Invalid name', errcode = 'P0001';
  end if;
  if p_service is null or p_service not in (
    'modern_adult', 'modern_child', 'simple', 'wash_once', 'wash_twice',
    'beard', 'edge', 'child', 'face', 'other'
  ) then
    raise exception using message = 'Invalid service', errcode = 'P0001';
  end if;
  insert into public.appointments (name, service) values (v_name, p_service)
  returning id into v_id;
  loop
    v_code := upper(substr(encode(extensions.gen_random_bytes(5), 'hex'), 1, 8));
    exit when not exists (select 1 from public.booking_secrets where payment_code = v_code);
  end loop;
  insert into public.booking_secrets (appointment_id, cancel_token_hash, payment_code)
  values (v_id, encode(extensions.digest(extensions.gen_random_bytes(32), 'sha256'), 'hex'), v_code);
  return v_id;
end;
$$;

create or replace function public.admin_get_payment_codes()
returns table(appointment_id uuid, payment_code text)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  if not coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false) then
    raise exception using message = 'Administrator access required', errcode = '42501';
  end if;
  return query
    select s.appointment_id, s.payment_code
    from public.booking_secrets s
    join public.appointments a on a.id = s.appointment_id
    where a.status <> 'cancelled';
end;
$$;

revoke all on function public.create_booking(text, text, text) from public;
revoke all on function public.cancel_booking(uuid, text) from public;
revoke all on function public.admin_add_booking(text, text) from public;
revoke all on function public.admin_get_payment_codes() from public;
grant execute on function public.create_booking(text, text, text) to anon, authenticated;
grant execute on function public.cancel_booking(uuid, text) to anon, authenticated;
grant execute on function public.admin_add_booking(text, text) to authenticated;
grant execute on function public.admin_get_payment_codes() to authenticated;

drop trigger if exists set_shop_settings_updated_at on public.shop_settings;
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
create trigger set_shop_settings_updated_at
before update on public.shop_settings
for each row execute function public.set_updated_at();

alter table public.appointments replica identity full;
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'appointments'
  ) then
    alter publication supabase_realtime add table public.appointments;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'shop_settings'
  ) then
    alter publication supabase_realtime add table public.shop_settings;
  end if;
end;
$$;
