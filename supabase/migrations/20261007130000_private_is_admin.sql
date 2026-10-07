-- Move is_admin() out of the API-exposed `public` schema.
--
-- Supabase's security advisor (lints 0028/0029) flagged it: any SECURITY
-- DEFINER function in `public` is callable as /rest/v1/rpc/is_admin. It only
-- ever revealed whether the *caller* is an admin, but it should not be API
-- surface at all. `private` is not in the Data API's exposed schemas.
--
-- Policies reference the function by OID, not by name, so every policy from
-- the init migration keeps working unchanged after the move.

create schema if not exists private;

-- Policies are evaluated as the querying role, so both API roles need to be
-- able to execute the function. Usage here does not expose it over HTTP.
grant usage on schema private to anon, authenticated;

alter function public.is_admin() set schema private;

revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;
