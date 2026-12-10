-- TİDA Demo: İstifadəçi qeydiyyatı/girişi, Server-tərəfli sessiya/vaxt yoxlaması və Leaderboard
-- Bu skripti Supabase Dashboard -> SQL Editor bölməsində işə salın.

create extension if not exists pgcrypto;

-- 1. İstifadəçilər cədvəli
create table if not exists public.app_users (
  id uuid primary key default gen_random_uuid(),
  username text not null,
  username_lower text generated always as (lower(trim(username))) stored,
  password_hash text not null,
  session_token uuid,
  created_at timestamptz not null default now(),
  constraint app_users_username_lower_unique unique (username_lower)
);

alter table public.app_users
  add column if not exists session_token uuid;

-- 2. Demo sessiyaları cədvəli (F12 ilə vaxt saxtakarlığının qarşısını almaq üçün)
create table if not exists public.demo_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.app_users(id) on delete cascade,
  started_at timestamptz not null default clock_timestamp(),
  completed_at timestamptz,
  is_used boolean not null default false
);

-- 3. Leaderboard nəticələri cədvəli
create table if not exists public.leaderboard_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.app_users(id) on delete cascade,
  username text not null,
  duration_ms integer not null check (duration_ms > 0),
  captcha_mode text not null,
  project_name text,
  payment_method text,
  created_at timestamptz not null default now()
);

create index if not exists idx_leaderboard_duration
  on public.leaderboard_entries (duration_ms asc, created_at asc);

-- 4. RLS (Row Level Security)
alter table public.app_users enable row level security;
alter table public.demo_sessions enable row level security;
alter table public.leaderboard_entries enable row level security;

drop policy if exists "Leaderboard hamı üçün oxunaqlıdır" on public.leaderboard_entries;
create policy "Leaderboard hamı üçün oxunaqlıdır"
  on public.leaderboard_entries
  for select
  to anon, authenticated
  using (true);

-- 5. Qeydiyyat RPC funksiyası
create or replace function public.register_user(
  p_username text,
  p_password text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean_username text := trim(coalesce(p_username, ''));
  v_token uuid := gen_random_uuid();
  v_user record;
begin
  if char_length(v_clean_username) < 3 then
    return jsonb_build_object('ok', false, 'error', 'İstifadəçi adı ən azı 3 simvol olmalıdır.');
  end if;

  if char_length(coalesce(p_password, '')) < 4 then
    return jsonb_build_object('ok', false, 'error', 'Şifrə ən azı 4 simvol olmalıdır.');
  end if;

  if exists (
    select 1 from public.app_users where username_lower = lower(v_clean_username)
  ) then
    return jsonb_build_object('ok', false, 'error', 'Bu istifadəçi adı artıq mövcuddur.');
  end if;

  insert into public.app_users (username, password_hash, session_token)
  values (v_clean_username, crypt(p_password, gen_salt('bf')), v_token)
  returning id, username, session_token into v_user;

  return jsonb_build_object(
    'ok', true,
    'user', jsonb_build_object(
      'id', v_user.id,
      'username', v_user.username,
      'session_token', v_user.session_token
    )
  );
end;
$$;

-- 6. Giriş RPC funksiyası
create or replace function public.login_user(
  p_username text,
  p_password text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean_username text := trim(coalesce(p_username, ''));
  v_token uuid := gen_random_uuid();
  v_user record;
begin
  select id, username, password_hash
    into v_user
    from public.app_users
   where username_lower = lower(v_clean_username)
   limit 1;

  if not found or v_user.password_hash <> crypt(coalesce(p_password, ''), v_user.password_hash) then
    return jsonb_build_object('ok', false, 'error', 'İstifadəçi adı və ya şifrə yanlışdır.');
  end if;

  update public.app_users
     set session_token = v_token
   where id = v_user.id;

  return jsonb_build_object(
    'ok', true,
    'user', jsonb_build_object(
      'id', v_user.id,
      'username', v_user.username,
      'session_token', v_token
    )
  );
end;
$$;

-- 7. Demo satış sessiyasını başladan RPC
create or replace function public.start_demo_session(
  p_user_id uuid,
  p_session_token uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_session_id uuid;
begin
  if not exists (
    select 1 from public.app_users
     where id = p_user_id and session_token = p_session_token
  ) then
    return jsonb_build_object('ok', false, 'error', 'Sessiya etibarsızdır. Yenidən daxil olun.');
  end if;

  insert into public.demo_sessions (user_id)
  values (p_user_id)
  returning id into v_session_id;

  return jsonb_build_object('ok', true, 'session_id', v_session_id);
end;
$$;

-- 8. Leaderboard nəticəsini server vaxtı ilə yadda saxlayan RPC
drop function if exists public.submit_leaderboard_score(uuid, integer, text, text, text);
create or replace function public.submit_leaderboard_score(
  p_user_id uuid,
  p_session_token uuid,
  p_session_id uuid,
  p_captcha_mode text,
  p_project_name text default null,
  p_payment_method text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_username text;
  v_session record;
  v_duration_ms integer;
begin
  select username into v_username
    from public.app_users
   where id = p_user_id and session_token = p_session_token;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'İstifadəçi sessiyası etibarsızdır.');
  end if;

  select id, started_at, is_used
    into v_session
    from public.demo_sessions
   where id = p_session_id and user_id = p_user_id
   for update;

  if not found or v_session.is_used then
    return jsonb_build_object('ok', false, 'error', 'Demo sessiyası tapılmadı və ya artıq istifadə olunub.');
  end if;

  v_duration_ms := greatest(
    1,
    round(extract(epoch from (clock_timestamp() - v_session.started_at)) * 1000)::integer
  );

  update public.demo_sessions
     set is_used = true,
         completed_at = clock_timestamp()
   where id = v_session.id;

  insert into public.leaderboard_entries (
    user_id,
    username,
    duration_ms,
    captcha_mode,
    project_name,
    payment_method
  )
  values (
    p_user_id,
    v_username,
    v_duration_ms,
    coalesce(nullif(trim(p_captcha_mode), ''), 'Günün tarixi'),
    p_project_name,
    p_payment_method
  );

  return jsonb_build_object('ok', true, 'duration_ms', v_duration_ms);
end;
$$;

-- İcazələr
grant execute on function public.register_user(text, text) to anon, authenticated;
grant execute on function public.login_user(text, text) to anon, authenticated;
grant execute on function public.start_demo_session(uuid, uuid) to anon, authenticated;
grant execute on function public.submit_leaderboard_score(uuid, uuid, uuid, text, text, text) to anon, authenticated;
grant select on public.leaderboard_entries to anon, authenticated;

notify pgrst, 'reload schema';
