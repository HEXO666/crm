import { addDays, differenceInCalendarDays, format } from "date-fns";

import {
  analyticsSeries,
  automationTemplates,
  clients,
  contentIdeas,
  dailyFocus,
  founderProfile,
  knowledgeDocuments,
  leads,
  projects,
  saasIdeas,
  tasks,
} from "@/lib/data/mock";
import { isSupabaseConfigured } from "@/lib/env";
import type {
  AutomationTemplate,
  Client,
  ContentIdea,
  KnowledgeDocument,
  Lead,
  Project,
  SaasIdea,
  Task,
} from "@/types/domain";
import { getWorkspaceContext } from "@/lib/workspace";

export async function getLeads(): Promise<Lead[]> {
  if (!isSupabaseConfigured) {
    return leads;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return leads;
  }

  const { data } = await workspace.context.supabase
    .from("leads")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("created_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    company: row.company_name,
    contact: row.contact_name,
    email: row.email ?? "",
    source: row.source ?? "Unknown",
    status: row.status as Lead["status"],
    score: row.score,
    estimatedValue: Number(row.estimated_value ?? 0),
    painPoint: row.pain_points?.join(" · ") ?? "No pain points documented yet.",
    nextStep: row.next_step ?? "Define next step",
    nextContactAt: row.next_contact_at ?? new Date().toISOString().slice(0, 10),
    services: row.services ?? [],
  }));
}

export async function getClients(): Promise<Client[]> {
  if (!isSupabaseConfigured) {
    return clients;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return clients;
  }

  const { data } = await workspace.context.supabase
    .from("clients")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("created_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    name: row.name,
    primaryContact: row.primary_contact_name ?? "Primary contact not set",
    email: row.primary_contact_email ?? "",
    industry: row.industry ?? "General",
    health: row.health as Client["health"],
    monthlyValue: Number(row.monthly_value ?? 0),
    activeProjects: row.active_projects_count,
    retainedSince: row.created_at.slice(0, 10),
    summary: row.summary ?? "No account summary yet.",
  }));
}

export async function getProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured) {
    return projects;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return projects;
  }

  const { data } = await workspace.context.supabase
    .from("projects")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("created_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    clientId: row.client_id ?? "",
    name: row.name,
    status: row.status as Project["status"],
    progress: row.progress,
    dueDate: row.due_date ?? new Date().toISOString().slice(0, 10),
    priority: row.priority as Project["priority"],
    summary: row.description ?? "No project summary yet.",
  }));
}

export async function getTasks(): Promise<Task[]> {
  if (!isSupabaseConfigured) {
    return tasks;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return tasks;
  }

  const { data } = await workspace.context.supabase
    .from("tasks")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("created_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    projectId: row.project_id ?? "",
    title: row.title,
    status: (row.status === "blocked" ? "review" : row.status) as Task["status"],
    priority: row.priority as Task["priority"],
    dueAt: row.due_at ?? new Date().toISOString().slice(0, 10),
    owner: row.assignee_id ?? "Unassigned",
  }));
}

export async function getContentIdeas(): Promise<ContentIdea[]> {
  if (!isSupabaseConfigured) {
    return contentIdeas;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return contentIdeas;
  }

  const { data } = await workspace.context.supabase
    .from("content_ideas")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("created_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    pillar: row.pillar ?? "General",
    format: row.format ?? "Post",
    score: row.score,
    status: row.status as ContentIdea["status"],
    hook: row.hook ?? "No hook saved yet.",
    cta: row.cta ?? "Define CTA",
  }));
}

export async function getAutomationTemplates(): Promise<AutomationTemplate[]> {
  if (!isSupabaseConfigured) {
    return automationTemplates;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return automationTemplates;
  }

  const { data } = await workspace.context.supabase
    .from("automation_templates")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("created_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category ?? "General",
    complexity: row.complexity as AutomationTemplate["complexity"],
    tags: row.tags ?? [],
    apps: row.apps_used ?? [],
    favorite: row.favorite,
    description: row.notes ?? "No template notes yet.",
    workflowJson:
      row.workflow_json && typeof row.workflow_json === "object"
        ? (row.workflow_json as Record<string, unknown>)
        : null,
  }));
}

export async function getSaasIdeas(): Promise<SaasIdea[]> {
  if (!isSupabaseConfigured) {
    return saasIdeas;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return saasIdeas;
  }

  const { data } = await workspace.context.supabase
    .from("saas_opportunities")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("created_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    audience: row.audience ?? "General operators",
    confidence: row.confidence_score,
    urgency: row.urgency_score,
    stage: row.stage as SaasIdea["stage"],
    problem: row.problem,
  }));
}

export async function getKnowledgeDocuments(): Promise<KnowledgeDocument[]> {
  if (!isSupabaseConfigured) {
    return knowledgeDocuments;
  }

  const workspace = await getWorkspaceContext();
  if (!workspace.context) {
    return knowledgeDocuments;
  }

  const { data } = await workspace.context.supabase
    .from("knowledge_documents")
    .select("*")
    .eq("workspace_id", workspace.context.workspaceId)
    .order("updated_at", { ascending: false });

  if (!data?.length) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category ?? "General",
    summary: row.summary ?? "No summary saved yet.",
    content: row.content ?? "",
    tags: row.tags ?? [],
    updatedAt: row.updated_at.slice(0, 10),
  }));
}

export async function getDashboardSnapshot() {
  const [resolvedLeads, resolvedClients, resolvedProjects, resolvedTasks, resolvedContentIdeas, resolvedAutomationTemplates, resolvedSaasIdeas, resolvedKnowledgeDocuments] =
    await Promise.all([
      getLeads(),
      getClients(),
      getProjects(),
      getTasks(),
      getContentIdeas(),
      getAutomationTemplates(),
      getSaasIdeas(),
      getKnowledgeDocuments(),
    ]);

  const wonPipeline = resolvedLeads
    .filter((lead) => ["proposal", "negotiation", "won"].includes(lead.status))
    .reduce((sum, lead) => sum + lead.estimatedValue, 0);

  const overdueTasks = resolvedTasks.filter(
    (task) => task.status !== "done" && differenceInCalendarDays(new Date(task.dueAt), new Date()) < 0,
  ).length;

  return {
    founderProfile,
    dailyFocus,
    leads: resolvedLeads,
    clients: resolvedClients,
    projects: resolvedProjects,
    tasks: resolvedTasks,
    contentIdeas: resolvedContentIdeas,
    automationTemplates: resolvedAutomationTemplates,
    saasIdeas: resolvedSaasIdeas,
    knowledgeDocuments: resolvedKnowledgeDocuments,
    analyticsSeries,
    metrics: {
      activeClients: resolvedClients.length,
      pipelineValue: wonPipeline,
      activeProjects: resolvedProjects.filter((project) => project.status !== "done").length,
      scheduledPosts: resolvedContentIdeas.filter((idea) => idea.status === "scheduled").length,
      overdueTasks,
      nextReviewDate: format(addDays(new Date(), 2), "yyyy-MM-dd"),
    },
  };
}

export async function searchCompanyData(query: string) {
  const [resolvedLeads, resolvedClients, resolvedProjects, resolvedTemplates, resolvedKnowledge, resolvedIdeas] =
    await Promise.all([
      getLeads(),
      getClients(),
      getProjects(),
      getAutomationTemplates(),
      getKnowledgeDocuments(),
      getSaasIdeas(),
    ]);

  const term = query.toLowerCase();
  return {
    leads: resolvedLeads.filter(
      (lead) =>
        lead.company.toLowerCase().includes(term) ||
        lead.painPoint.toLowerCase().includes(term),
    ),
    clients: resolvedClients.filter(
      (client) =>
        client.name.toLowerCase().includes(term) ||
        client.summary.toLowerCase().includes(term),
    ),
    projects: resolvedProjects.filter(
      (project) =>
        project.name.toLowerCase().includes(term) ||
        project.summary.toLowerCase().includes(term),
    ),
    templates: resolvedTemplates.filter(
      (template) =>
        template.title.toLowerCase().includes(term) ||
        template.description.toLowerCase().includes(term),
    ),
    knowledge: resolvedKnowledge.filter(
      (document) =>
        document.title.toLowerCase().includes(term) ||
        document.summary.toLowerCase().includes(term) ||
        document.tags.some((tag) => tag.includes(term)),
    ),
    ideas: resolvedIdeas.filter(
      (idea) =>
        idea.title.toLowerCase().includes(term) ||
        idea.problem.toLowerCase().includes(term),
    ),
  };
}
