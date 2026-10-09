-- Contact form insert policy (public submissions allowed with throttling)
-- The sendContactMessage action uses the public (anon) client with built-in
-- per-IP rate limiting (60s window). RLS enforces status='new' on every insert.

grant insert on public.contact_messages to anon;

create policy "Anyone inserts contact messages" on public.contact_messages
  for insert to anon
  with check (status = 'new');