-- Applied 27 Dec 2026. Counts openings of the Google 3D city per day and kind of page; no visitor data.
create table public.map_openings (day date not null default (now() at time zone 'America/New_York')::date, page text not null, count integer not null default 0, primary key (day, page));
alter table public.map_openings enable row level security;
revoke all on public.map_openings from anon, authenticated;
create function public.count_map_opening(p text) returns void language sql security invoker set search_path = '' as $$
  insert into public.map_openings (page, count) values (left(p, 20), 1)
  on conflict (day, page) do update set count = public.map_openings.count + 1;
$$;
revoke execute on function public.count_map_opening(text) from public, anon, authenticated;
grant execute on function public.count_map_opening(text) to service_role;
grant select, insert, update on public.map_openings to service_role;
