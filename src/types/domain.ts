export type LeadStatus =
  | "new"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";

export type ClientHealth = "strong" | "stable" | "at_risk";

export type ProjectStatus = "planning" | "active" | "review" | "done";

export type TaskStatus = "todo" | "in_progress" | "review" | "done";

export type ContentStatus = "backlog" | "drafting" | "scheduled" | "published";

export type AutomationComplexity = "starter" | "operator" | "advanced";

export type IdeaStage = "captured" | "validated" | "building" | "parked";

export interface Lead {
  id: string;
  company: string;
  contact: string;
  email: string;
  source: string;
  status: LeadStatus;
  score: number;
  estimatedValue: number;
  painPoint: string;
  nextStep: string;
  nextContactAt: string;
  services: string[];
}

export interface Client {
  id: string;
  name: string;
  primaryContact: string;
  email?: string;
  industry: string;
  health: ClientHealth;
  monthlyValue: number;
  activeProjects: number;
  retainedSince: string;
  summary: string;
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  priority: "low" | "medium" | "high";
  summary: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  priority: "low" | "medium" | "high";
  dueAt: string;
  owner: string;
}

export interface ContentIdea {
  id: string;
  title: string;
  pillar: string;
  format: string;
  score: number;
  status: ContentStatus;
  hook: string;
  cta: string;
}

export interface AutomationTemplate {
  id: string;
  title: string;
  category: string;
  complexity: AutomationComplexity;
  tags: string[];
  apps: string[];
  favorite: boolean;
  description: string;
  workflowJson: Record<string, unknown> | null;
}

export interface SaasIdea {
  id: string;
  title: string;
  audience: string;
  confidence: number;
  urgency: number;
  stage: IdeaStage;
  problem: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  tags: string[];
  updatedAt: string;
}
