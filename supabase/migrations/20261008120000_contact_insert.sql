-- Let the public contact form create messages. Anyone (anon) may INSERT a
-- row; reads stay admin-only, so submissions cannot be enumerated back out.
-- Abuse is bounded by the server action's honeypot + IP throttle, not by RLS.
grant insert on public.contact_messages to anon, authenticated;

create policy "Anyone can send a contact message" on public.contact_messages
  for insert to anon, authenticated
  with check (status = 'new');
