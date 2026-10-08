-- Correct the social link URLs in the live database (the seed migration
-- was already applied with the old/stale handles, and Supabase will not
-- re-apply a migration with the same filename).
update public.social_links set url = 'https://linkedin.com/in/yeshey-ngedup-644489414'
  where id = 'social-linkedin';
update public.social_links set url = 'https://www.instagram.com/yeno_2025/'
  where id = 'social-instagram';
update public.social_links set url = 'https://github.com/yeshngedup-debug'
  where id = 'social-github';
