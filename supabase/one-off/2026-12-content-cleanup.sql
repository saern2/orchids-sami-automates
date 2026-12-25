-- One-off content cleanup for the live database. Paste into Supabase -> SQL Editor and run once.
-- Not a migration: `npm run db:migrate` does not run this folder.
-- Nothing is deleted. Unpublished rows can be switched back on in /admin.
begin;

-- 1. Remove result lines with numbers that were never measured.
update projects set results = array[
  'Calls answered 24 hours a day without adding staff',
  'No missed calls outside office hours',
  'Appointments booked during the call',
  'Every call logged and summarised'
] where slug = 'ai-inbound-calling';

update projects set results = array[
  'Reminders and follow-ups called automatically from a patient list',
  'Reduced patient drop-off and no-shows',
  'Full record of every attempt and outcome'
] where slug = 'outbound-calling-agent';

update projects set results = array[
  'Prospecting reduced to pasting a link',
  'Consistent, personalised first messages'
] where slug = 'linkedin-lead-generation';

-- 2. Replace slogan-style lines with plain descriptions.
update projects set results = array[
  'Consistent posting without daily effort',
  'Posts go out on schedule without anyone logging in'
] where slug = 'social-media-automation';

update projects set subtitle = 'Relevant headlines, tagged by sentiment and delivered to you'
where slug = 'news-scraper';

-- 3. One spelling for the client name.
update projects set client_name = 'Elite VCM' where client_name = 'EliteVCM';

-- 4. Unpublish the duplicate email project and the two projects aimed at freelancers and developers.
update projects set published = false
where slug in ('ai-email-content-scraper-smart-responder', 'reddit-lead-extractor', 'json-prompts-generator');

-- 5. Unpublish the two two-word reviews. The full-sentence review stays.
update testimonials set published = false where author in ('eluolliahc', 'zak_195');

commit;
