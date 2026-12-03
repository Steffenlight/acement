-- LIGHT 12-week tracker ("My progress" page). 2026-12-01.
-- Profiles are keyed by an unguessable token: the customer's Klaviyo profile id,
-- which every tracker email puts in her personal link (lighthealth.co/me/<token>).
-- The page talks to the database only through the three functions below, with the
-- public anon key. Tables are closed to direct access (RLS on, no policies).

create schema if not exists tracker;

create table if not exists tracker.profiles (
  token        text primary key check (length(token) between 20 and 64),
  created_at   timestamptz not null default now(),
  first_name   text,
  coach_note   text,            -- written by her coach (coaching buyers); shown on top of the page
  coach_note_at timestamptz,
  has_coaching boolean not null default false,
  consent_at   timestamptz      -- health-data consent, given on first check-in
);

create table if not exists tracker.checkins (
  token          text not null references tracker.profiles(token) on delete cascade,
  week           int  not null check (week between 0 and 12),
  cravings       int  check (cravings between 1 and 5),
  energy         int  check (energy between 1 and 5),
  waist_in       numeric(5,1) check (waist_in between 15 and 80),
  kitchen_closed int  check (kitchen_closed between 0 and 7),
  protein_bfast  int  check (protein_bfast between 0 and 7),
  updated_at     timestamptz not null default now(),
  primary key (token, week)
);

-- Daily dose log (2026-12-03). One row per day she taps "I took LIGHT today".
-- Backs the money-back guarantee rule: at least 80 of 90 days logged, the 90 days
-- starting on her first logged day (Refund Policy). Only today can be logged, no backfill.
create table if not exists tracker.doses (
  token     text not null references tracker.profiles(token) on delete cascade,
  day       date not null,           -- her local calendar date
  logged_at timestamptz not null default now(),
  primary key (token, day)
);

alter table tracker.profiles enable row level security;
alter table tracker.checkins enable row level security;
alter table tracker.doses enable row level security;

-- Week 0 = the first 7 days after the profile was made (baseline), up to week 12.
create or replace function tracker.week_of(p_created timestamptz)
returns int language sql immutable as $$
  select least(12, greatest(0, floor(extract(epoch from (now() - p_created)) / 604800)::int))
$$;

-- Open the page: makes the profile the first time, returns everything she sees.
create or replace function public.tracker_get(p_token text)
returns jsonb language plpgsql security definer set search_path = tracker, public as $$
declare p tracker.profiles;
begin
  if p_token is null or length(p_token) < 20 or length(p_token) > 64 or p_token !~ '^[A-Za-z0-9_-]+$' then
    raise exception 'bad token';
  end if;
  insert into tracker.profiles(token) values (p_token) on conflict do nothing;
  select * into p from tracker.profiles where token = p_token;
  return jsonb_build_object(
    'week', tracker.week_of(p.created_at),
    'created_at', p.created_at,
    'first_name', p.first_name,
    'consented', p.consent_at is not null,
    'has_coaching', p.has_coaching,
    'coach_note', p.coach_note,
    'coach_note_at', p.coach_note_at,
    'checkins', coalesce((select jsonb_agg(to_jsonb(c) - 'token' order by c.week)
                          from tracker.checkins c where c.token = p_token), '[]'::jsonb),
    'dose_days', coalesce((select jsonb_agg(d.day order by d.day)
                           from tracker.doses d where d.token = p_token), '[]'::jsonb)
  );
end $$;

-- Save this week's answers (one row per week; answering again overwrites).
create or replace function public.tracker_checkin(
  p_token text, p_cravings int, p_energy int, p_waist numeric,
  p_kitchen int, p_protein int, p_consent boolean)
returns jsonb language plpgsql security definer set search_path = tracker, public as $$
declare p tracker.profiles; w int;
begin
  select * into p from tracker.profiles where token = p_token;
  if not found then raise exception 'no profile'; end if;
  if p.consent_at is null and not coalesce(p_consent, false) then raise exception 'consent needed'; end if;
  if p.consent_at is null then update tracker.profiles set consent_at = now() where token = p_token; end if;
  w := tracker.week_of(p.created_at);
  insert into tracker.checkins(token, week, cravings, energy, waist_in, kitchen_closed, protein_bfast)
  values (p_token, w, p_cravings, p_energy, p_waist, p_kitchen, p_protein)
  on conflict (token, week) do update set
    cravings = excluded.cravings, energy = excluded.energy, waist_in = excluded.waist_in,
    kitchen_closed = excluded.kitchen_closed, protein_bfast = excluded.protein_bfast, updated_at = now();
  return public.tracker_get(p_token);
end $$;

-- Log today's dose. p_day is her local date; it must be within a day of UTC today
-- (covers every time zone), so past days cannot be filled in later.
create or replace function public.tracker_dose(p_token text, p_day date, p_consent boolean)
returns jsonb language plpgsql security definer set search_path = tracker, public as $$
declare p tracker.profiles; utc_today date := (now() at time zone 'utc')::date;
begin
  select * into p from tracker.profiles where token = p_token;
  if not found then raise exception 'no profile'; end if;
  if p.consent_at is null and not coalesce(p_consent, false) then raise exception 'consent needed'; end if;
  if p.consent_at is null then update tracker.profiles set consent_at = now() where token = p_token; end if;
  if p_day is null or p_day < utc_today - 1 or p_day > utc_today + 1 then raise exception 'bad day'; end if;
  insert into tracker.doses(token, day) values (p_token, p_day) on conflict do nothing;
  return public.tracker_get(p_token);
end $$;

-- She can delete everything (Consumer Health Data policy).
create or replace function public.tracker_delete(p_token text)
returns void language sql security definer set search_path = tracker, public as $$
  delete from tracker.profiles where token = p_token
$$;

revoke all on all tables in schema tracker from anon, authenticated;
revoke all on function public.tracker_get(text), public.tracker_checkin(text,int,int,numeric,int,int,boolean), public.tracker_dose(text,date,boolean), public.tracker_delete(text) from public;
grant execute on function public.tracker_get(text), public.tracker_checkin(text,int,int,numeric,int,int,boolean), public.tracker_dose(text,date,boolean), public.tracker_delete(text) to anon;
