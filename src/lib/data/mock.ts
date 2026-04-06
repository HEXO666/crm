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

export const founderProfile = {
  name: "Salah Eddine",
  workspaceName: "Hextech Ops",
  focus: "Build leverage, keep delivery predictable, and turn client pain into product.",
};

export const leads: Lead[] = [
  {
    id: "lead_1",
    company: "Nova Clinics",
    contact: "Amira Bennani",
    email: "amira@novaclinics.ma",
    source: "Referral",
    status: "proposal",
    score: 88,
    estimatedValue: 12500,
    painPoint: "Manual appointment follow-ups and fragmented lead capture.",
    nextStep: "Send automation stack proposal",
    nextContactAt: "2026-04-07",
    services: ["CRM build", "Automation"],
  },
  {
    id: "lead_2",
    company: "Atlas Solar",
    contact: "Youssef Karim",
    email: "youssef@atlassolar.io",
    source: "LinkedIn",
    status: "qualified",
    score: 74,
    estimatedValue: 9000,
    painPoint: "Sales team misses follow-ups across WhatsApp and forms.",
    nextStep: "Discovery workshop",
    nextContactAt: "2026-04-08",
    services: ["Lead ops", "AI assistant"],
  },
  {
    id: "lead_3",
    company: "Meraki Studio",
    contact: "Lina Hadi",
    email: "lina@merakistudio.co",
    source: "Website",
    status: "negotiation",
    score: 91,
    estimatedValue: 17800,
    painPoint: "No visibility across client projects and recurring retainers.",
    nextStep: "Finalize scope and onboarding plan",
    nextContactAt: "2026-04-06",
    services: ["Internal OS", "Reporting"],
  },
];

export const clients: Client[] = [
  {
    id: "client_1",
    name: "Auralis Media",
    primaryContact: "Nadia Faris",
    email: "nadia@auralis.media",
    industry: "Media",
    health: "strong",
    monthlyValue: 4200,
    activeProjects: 2,
    retainedSince: "2025-08-12",
    summary: "High-trust client focused on lead generation automations and content workflows.",
  },
  {
    id: "client_2",
    name: "Kenza Properties",
    primaryContact: "Rachid El Idrissi",
    email: "rachid@kenzaproperties.ma",
    industry: "Real estate",
    health: "stable",
    monthlyValue: 2800,
    activeProjects: 1,
    retainedSince: "2025-11-03",
    summary: "Needs stronger reporting and cross-channel inquiry routing.",
  },
  {
    id: "client_3",
    name: "Pulse Fitness",
    primaryContact: "Sara Chafi",
    email: "sara@pulsefitness.ma",
    industry: "Fitness",
    health: "at_risk",
    monthlyValue: 1900,
    activeProjects: 1,
    retainedSince: "2026-01-19",
    summary: "Onboarding is complete, but response-time expectations are tightening.",
  },
];

export const projects: Project[] = [
  {
    id: "project_1",
    name: "Founder Dashboard Rollout",
    clientId: "client_1",
    status: "active",
    progress: 72,
    dueDate: "2026-04-18",
    priority: "high",
    summary: "Unified visibility for revenue, content, projects, and automations.",
  },
  {
    id: "project_2",
    name: "Sales Follow-up Automation",
    clientId: "client_2",
    status: "review",
    progress: 89,
    dueDate: "2026-04-10",
    priority: "medium",
    summary: "Auto-routing, reminders, and no-response escalation in n8n.",
  },
  {
    id: "project_3",
    name: "Retention Insights Layer",
    clientId: "client_3",
    status: "planning",
    progress: 24,
    dueDate: "2026-04-29",
    priority: "high",
    summary: "Surface churn signals from delivery lag and campaign underperformance.",
  },
];

export const tasks: Task[] = [
  {
    id: "task_1",
    projectId: "project_1",
    title: "Polish KPI cards and founder focus widget",
    status: "in_progress",
    priority: "high",
    dueAt: "2026-04-06",
    owner: "Salah",
  },
  {
    id: "task_2",
    projectId: "project_2",
    title: "Review client webhook mapping with real sample payloads",
    status: "todo",
    priority: "medium",
    dueAt: "2026-04-07",
    owner: "Salah",
  },
  {
    id: "task_3",
    projectId: "project_3",
    title: "Define churn risk scoring logic",
    status: "review",
    priority: "high",
    dueAt: "2026-04-08",
    owner: "Salah",
  },
  {
    id: "task_4",
    projectId: "project_1",
    title: "Document AI tool contract and response format",
    status: "done",
    priority: "medium",
    dueAt: "2026-04-05",
    owner: "Salah",
  },
];

export const contentIdeas: ContentIdea[] = [
  {
    id: "content_1",
    title: "The hidden cost of scattered lead channels",
    pillar: "Education",
    format: "LinkedIn carousel",
    score: 92,
    status: "drafting",
    hook: "If your leads live in six places, your pipeline is already leaking.",
    cta: "Offer a free lead-flow audit.",
  },
  {
    id: "content_2",
    title: "3 automations every agency founder should build first",
    pillar: "Authority",
    format: "X thread",
    score: 87,
    status: "scheduled",
    hook: "The first systems you automate decide how fast your company compounds.",
    cta: "Invite readers to reply with their bottleneck.",
  },
  {
    id: "content_3",
    title: "How client pain points become SaaS opportunities",
    pillar: "Behind the scenes",
    format: "Short-form video",
    score: 84,
    status: "backlog",
    hook: "The best SaaS ideas usually show up disguised as repeated support requests.",
    cta: "Push viewers to save the framework.",
  },
];

export const automationTemplates: AutomationTemplate[] = [
  {
    id: "tpl_1",
    title: "Lead Enrichment and Routing",
    category: "Sales ops",
    complexity: "operator",
    tags: ["hubspot", "openai", "slack"],
    apps: ["Webhook", "OpenAI", "Supabase", "Slack"],
    favorite: true,
    description: "Captures inbound leads, enriches them, scores urgency, and routes by segment.",
    workflowJson: {
      name: "Lead Enrichment and Routing",
      nodes: [
        { id: "1", name: "Inbound Webhook", type: "n8n-nodes-base.webhook" },
        { id: "2", name: "Score Lead", type: "n8n-nodes-base.code" },
        { id: "3", name: "Save to Supabase", type: "n8n-nodes-base.supabase" },
      ],
      connections: {},
    },
  },
  {
    id: "tpl_2",
    title: "Client Onboarding Packet Generator",
    category: "Client ops",
    complexity: "advanced",
    tags: ["notion", "google-drive", "docs"],
    apps: ["Typeform", "Google Docs", "Gmail", "Supabase"],
    favorite: false,
    description: "Creates folders, summary docs, kickoff tasks, and sends a clean onboarding email.",
    workflowJson: {
      name: "Client Onboarding Packet Generator",
      nodes: [
        { id: "1", name: "Form Trigger", type: "n8n-nodes-base.typeformTrigger" },
        { id: "2", name: "Create Docs", type: "n8n-nodes-base.googleDocs" },
      ],
      connections: {},
    },
  },
  {
    id: "tpl_3",
    title: "Content Repurposing Pipeline",
    category: "Content",
    complexity: "starter",
    tags: ["linkedin", "x", "ideas"],
    apps: ["Supabase", "DeepSeek", "Buffer"],
    favorite: true,
    description: "Turns one insight into multiple social post drafts with platform-aware formatting.",
    workflowJson: {
      name: "Content Repurposing Pipeline",
      nodes: [
        { id: "1", name: "Fetch Insight", type: "n8n-nodes-base.supabase" },
        { id: "2", name: "Draft Variants", type: "n8n-nodes-base.httpRequest" },
      ],
      connections: {},
    },
  },
];

export const saasIdeas: SaasIdea[] = [
  {
    id: "idea_1",
    title: "Inquiry Recovery Copilot",
    audience: "Service businesses with high inbound volume",
    confidence: 82,
    urgency: 90,
    stage: "validated",
    problem: "Teams lose track of warm leads when responses spill across forms, WhatsApp, and email.",
  },
  {
    id: "idea_2",
    title: "Founder Delivery Radar",
    audience: "Solo agency founders",
    confidence: 76,
    urgency: 72,
    stage: "building",
    problem: "Founders lack a clean daily command center for delivery, sales, and content momentum.",
  },
  {
    id: "idea_3",
    title: "Retention Signal Engine",
    audience: "Boutique agencies with retainers",
    confidence: 61,
    urgency: 66,
    stage: "captured",
    problem: "Retention risk appears too late because quality and response delays are hard to see early.",
  },
];

export const knowledgeDocuments: KnowledgeDocument[] = [
  {
    id: "doc_1",
    title: "Client Discovery Call Framework",
    category: "Sales",
    summary: "Question bank for surfacing urgency, budget logic, and workflow friction in under 30 minutes.",
    content:
      "Use this framework to open with business context, map the current workflow, measure pain financially, and close with the next step owner.",
    tags: ["discovery", "sales", "calls"],
    updatedAt: "2026-04-03",
  },
  {
    id: "doc_2",
    title: "Internal SOP: Project Kickoff",
    category: "Operations",
    summary: "Standard kickoff sequence covering scope lock, task seeding, and client communication.",
    content:
      "Kickoff starts after scope lock, then task seeding, delivery calendar alignment, and a kickoff note that confirms owners and response expectations.",
    tags: ["sop", "kickoff", "delivery"],
    updatedAt: "2026-04-01",
  },
  {
    id: "doc_3",
    title: "Content Voice Guide",
    category: "Marketing",
    summary: "Tone and structure rules for authority-driven posts that still feel human and practical.",
    content:
      "Write with calm authority, anchor every claim in operator reality, and prefer practical examples over vague marketing language.",
    tags: ["content", "voice", "brand"],
    updatedAt: "2026-03-28",
  },
];

export const analyticsSeries = [
  { month: "Jan", leads: 22, won: 4, revenue: 9200 },
  { month: "Feb", leads: 31, won: 7, revenue: 14300 },
  { month: "Mar", leads: 27, won: 6, revenue: 16200 },
  { month: "Apr", leads: 34, won: 8, revenue: 19800 },
];

export const dailyFocus = {
  headline: "Prioritize conversion leverage before new work enters the system.",
  bigThree: [
    "Close Meraki Studio scope and kickoff window.",
    "Ship the KPI and pipeline polish for the founder dashboard.",
    "Turn the lead recovery automation into a reusable template.",
  ],
  blockers: [
    "Need confirmed API payload sample from Kenza Properties.",
    "Pulse Fitness reporting baseline is incomplete.",
  ],
};
