-- Explicit table privileges (some Supabase projects no longer grant them automatically).
-- Row Level Security policies still decide which rows each role can reach. Safe to re-run.
grant usage on schema public to anon, authenticated, service_role;

grant all on public.profiles, public.tours, public.tour_events, public.payment_events,
  public.contact_messages, public.ai_usage to service_role;

grant select on public.profiles to authenticated;
revoke update on public.profiles from anon, authenticated;
grant update (full_name) on public.profiles to authenticated;

grant select, insert, update, delete on public.tours to authenticated;
grant select on public.tours to anon;

grant insert on public.tour_events to anon, authenticated;
grant select on public.tour_events to authenticated;

grant select on public.ai_usage to authenticated;

notify pgrst, 'reload schema';
