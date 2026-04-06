with first_workspace as (
  select id
  from public.workspaces
  order by created_at asc
  limit 1
)
insert into public.clients (
  workspace_id,
  name,
  primary_contact_name,
  industry,
  health,
  monthly_value,
  active_projects_count,
  summary
)
select
  first_workspace.id,
  'Auralis Media',
  'Nadia Faris',
  'Media',
  'strong',
  4200,
  2,
  'High-trust client focused on lead generation automations and content workflows.'
from first_workspace;

with first_workspace as (
  select id
  from public.workspaces
  order by created_at asc
  limit 1
)
insert into public.content_ideas (
  workspace_id,
  title,
  pillar,
  format,
  status,
  hook,
  cta,
  score
)
select
  first_workspace.id,
  'The hidden cost of scattered lead channels',
  'Education',
  'LinkedIn carousel',
  'drafting',
  'If your leads live in six places, your pipeline is already leaking.',
  'Offer a free lead-flow audit.',
  92
from first_workspace;
