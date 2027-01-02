-- Security: never take the role from signup metadata, which the client controls.
-- New accounts are always 'agent'. Promotion to super_admin is done by the service role.
-- Already applied to production on 2026-12-31 under this version.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  insert into public.agents (id, full_name, agency_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name',   'New Agent'),
    coalesce(new.raw_user_meta_data->>'agency_name', 'My Agency'),
    new.email,
    'agent'
  );
  return new;
end;
$function$;
