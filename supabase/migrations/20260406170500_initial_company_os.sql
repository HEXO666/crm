create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.is_workspace_member(workspace_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.workspace_members
    where workspace_id = workspace_uuid
      and user_id = auth.uid()
  );
$$;

create or replace function public.update_knowledge_search_vector()
returns trigger
language plpgsql
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('english', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.summary, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(new.content, '')), 'C');
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role text not null default 'founder',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  timezone text not null default 'Africa/Casablanca',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'owner',
  created_at timestamptz not null default timezone('utc', now()),
  primary key (workspace_id, user_id)
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  name text not null,
  primary_contact_name text,
  primary_contact_email text,
  industry text,
  health text not null default 'stable',
  monthly_value numeric(12, 2),
  active_projects_count integer not null default 0,
  summary text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  company_name text not null,
  contact_name text not null,
  email text,
  phone text,
  source text,
  status text not null default 'new',
  score integer not null default 50 check (score between 0 and 100),
  estimated_value numeric(12, 2),
  pain_points text[] default '{}',
  next_step text,
  next_contact_at date,
  services text[] default '{}',
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  name text not null,
  status text not null default 'planning',
  priority text not null default 'medium',
  progress integer not null default 0 check (progress between 0 and 100),
  due_date date,
  description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  client_id uuid references public.clients(id) on delete set null,
  title text not null,
  description text,
  status text not null default 'todo',
  priority text not null default 'medium',
  assignee_id uuid references public.profiles(id) on delete set null,
  due_at date,
  completed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.content_ideas (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  pillar text,
  format text,
  status text not null default 'backlog',
  hook text,
  cta text,
  score integer not null default 50 check (score between 0 and 100),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.social_posts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  idea_id uuid references public.content_ideas(id) on delete set null,
  platform text not null,
  status text not null default 'draft',
  scheduled_for timestamptz,
  hook text,
  body text,
  cta text,
  asset_path text,
  performance jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.automation_templates (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  category text,
  complexity text not null default 'starter',
  tags text[] default '{}',
  apps_used text[] default '{}',
  workflow_json jsonb default '{}'::jsonb,
  notes text,
  screenshot_path text,
  favorite boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.saas_opportunities (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  title text not null,
  audience text,
  stage text not null default 'captured',
  confidence_score integer not null default 50 check (confidence_score between 0 and 100),
  urgency_score integer not null default 50 check (urgency_score between 0 and 100),
  problem text not null,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  category text,
  summary text,
  content text,
  tags text[] default '{}',
  search_vector tsvector,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.daily_focus (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  focus_date date not null,
  big_three jsonb not null default '[]'::jsonb,
  wins jsonb not null default '[]'::jsonb,
  blockers text[] default '{}',
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (workspace_id, focus_date)
);

create table if not exists public.activity_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  entity_type text not null,
  entity_id uuid,
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.copilot_threads (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  title text not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.copilot_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.copilot_threads(id) on delete cascade,
  role text not null,
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_clients_workspace_id on public.clients(workspace_id);
create index if not exists idx_leads_workspace_id on public.leads(workspace_id);
create index if not exists idx_projects_workspace_id on public.projects(workspace_id);
create index if not exists idx_tasks_workspace_id on public.tasks(workspace_id);
create index if not exists idx_content_ideas_workspace_id on public.content_ideas(workspace_id);
create index if not exists idx_social_posts_workspace_id on public.social_posts(workspace_id);
create index if not exists idx_automation_templates_workspace_id on public.automation_templates(workspace_id);
create index if not exists idx_saas_opportunities_workspace_id on public.saas_opportunities(workspace_id);
create index if not exists idx_knowledge_documents_workspace_id on public.knowledge_documents(workspace_id);
create index if not exists idx_knowledge_documents_search_vector on public.knowledge_documents using gin(search_vector);

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_workspaces_updated_at on public.workspaces;
create trigger set_workspaces_updated_at
before update on public.workspaces
for each row execute function public.set_updated_at();

drop trigger if exists set_clients_updated_at on public.clients;
create trigger set_clients_updated_at
before update on public.clients
for each row execute function public.set_updated_at();

drop trigger if exists set_leads_updated_at on public.leads;
create trigger set_leads_updated_at
before update on public.leads
for each row execute function public.set_updated_at();

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

drop trigger if exists set_tasks_updated_at on public.tasks;
create trigger set_tasks_updated_at
before update on public.tasks
for each row execute function public.set_updated_at();

drop trigger if exists set_content_ideas_updated_at on public.content_ideas;
create trigger set_content_ideas_updated_at
before update on public.content_ideas
for each row execute function public.set_updated_at();

drop trigger if exists set_social_posts_updated_at on public.social_posts;
create trigger set_social_posts_updated_at
before update on public.social_posts
for each row execute function public.set_updated_at();

drop trigger if exists set_automation_templates_updated_at on public.automation_templates;
create trigger set_automation_templates_updated_at
before update on public.automation_templates
for each row execute function public.set_updated_at();

drop trigger if exists set_saas_opportunities_updated_at on public.saas_opportunities;
create trigger set_saas_opportunities_updated_at
before update on public.saas_opportunities
for each row execute function public.set_updated_at();

drop trigger if exists set_knowledge_documents_updated_at on public.knowledge_documents;
create trigger set_knowledge_documents_updated_at
before update on public.knowledge_documents
for each row execute function public.set_updated_at();

drop trigger if exists set_daily_focus_updated_at on public.daily_focus;
create trigger set_daily_focus_updated_at
before update on public.daily_focus
for each row execute function public.set_updated_at();

drop trigger if exists set_copilot_threads_updated_at on public.copilot_threads;
create trigger set_copilot_threads_updated_at
before update on public.copilot_threads
for each row execute function public.set_updated_at();

drop trigger if exists knowledge_documents_search_vector_trigger on public.knowledge_documents;
create trigger knowledge_documents_search_vector_trigger
before insert or update on public.knowledge_documents
for each row execute function public.update_knowledge_search_vector();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  generated_workspace_id uuid;
  generated_slug text;
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;

  generated_slug := lower(regexp_replace(coalesce(split_part(new.email, '@', 1), 'workspace'), '[^a-z0-9]+', '-', 'g'));

  insert into public.workspaces (name, slug, owner_id)
  values (
    coalesce(new.raw_user_meta_data ->> 'workspace_name', 'Hextech Workspace'),
    generated_slug || '-' || substring(new.id::text from 1 for 8),
    new.id
  )
  returning id into generated_workspace_id;

  insert into public.workspace_members (workspace_id, user_id, role)
  values (generated_workspace_id, new.id, 'owner')
  on conflict do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.clients enable row level security;
alter table public.leads enable row level security;
alter table public.projects enable row level security;
alter table public.tasks enable row level security;
alter table public.content_ideas enable row level security;
alter table public.social_posts enable row level security;
alter table public.automation_templates enable row level security;
alter table public.saas_opportunities enable row level security;
alter table public.knowledge_documents enable row level security;
alter table public.daily_focus enable row level security;
alter table public.activity_events enable row level security;
alter table public.copilot_threads enable row level security;
alter table public.copilot_messages enable row level security;

create policy "profiles are viewable by owner"
on public.profiles
for select
using (id = auth.uid());

create policy "profiles are updatable by owner"
on public.profiles
for update
using (id = auth.uid())
with check (id = auth.uid());

create policy "workspace members can view workspaces"
on public.workspaces
for select
using (public.is_workspace_member(id));

create policy "workspace owner can update workspace"
on public.workspaces
for update
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "workspace members can view membership"
on public.workspace_members
for select
using (public.is_workspace_member(workspace_id));

create policy "workspace owners can manage membership"
on public.workspace_members
for all
using (
  exists (
    select 1
    from public.workspaces
    where workspaces.id = workspace_members.workspace_id
      and workspaces.owner_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.workspaces
    where workspaces.id = workspace_members.workspace_id
      and workspaces.owner_id = auth.uid()
  )
);

create policy "workspace members access clients"
on public.clients
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access leads"
on public.leads
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access projects"
on public.projects
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access tasks"
on public.tasks
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access content ideas"
on public.content_ideas
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access social posts"
on public.social_posts
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access automation templates"
on public.automation_templates
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access saas opportunities"
on public.saas_opportunities
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access knowledge documents"
on public.knowledge_documents
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access daily focus"
on public.daily_focus
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access activity events"
on public.activity_events
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access copilot threads"
on public.copilot_threads
for all
using (public.is_workspace_member(workspace_id))
with check (public.is_workspace_member(workspace_id));

create policy "workspace members access copilot messages"
on public.copilot_messages
for all
using (
  exists (
    select 1
    from public.copilot_threads
    where copilot_threads.id = copilot_messages.thread_id
      and public.is_workspace_member(copilot_threads.workspace_id)
  )
)
with check (
  exists (
    select 1
    from public.copilot_threads
    where copilot_threads.id = copilot_messages.thread_id
      and public.is_workspace_member(copilot_threads.workspace_id)
  )
);

insert into storage.buckets (id, name, public)
values
  ('client-files', 'client-files', false),
  ('post-assets', 'post-assets', false),
  ('template-screenshots', 'template-screenshots', false),
  ('knowledge-assets', 'knowledge-assets', false)
on conflict (id) do nothing;

create policy "workspace members can read private assets"
on storage.objects
for select
using (
  bucket_id in ('client-files', 'post-assets', 'template-screenshots', 'knowledge-assets')
  and public.is_workspace_member(((storage.foldername(name))[1])::uuid)
);

create policy "workspace members can upload private assets"
on storage.objects
for insert
with check (
  bucket_id in ('client-files', 'post-assets', 'template-screenshots', 'knowledge-assets')
  and public.is_workspace_member(((storage.foldername(name))[1])::uuid)
);

create policy "workspace members can update private assets"
on storage.objects
for update
using (
  bucket_id in ('client-files', 'post-assets', 'template-screenshots', 'knowledge-assets')
  and public.is_workspace_member(((storage.foldername(name))[1])::uuid)
)
with check (
  bucket_id in ('client-files', 'post-assets', 'template-screenshots', 'knowledge-assets')
  and public.is_workspace_member(((storage.foldername(name))[1])::uuid)
);

create policy "workspace members can delete private assets"
on storage.objects
for delete
using (
  bucket_id in ('client-files', 'post-assets', 'template-screenshots', 'knowledge-assets')
  and public.is_workspace_member(((storage.foldername(name))[1])::uuid)
);

do $$
begin
  alter publication supabase_realtime add table public.leads;
exception when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.projects;
exception when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.tasks;
exception when duplicate_object then null;
end;
$$;
