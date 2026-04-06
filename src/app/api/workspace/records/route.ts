import { NextResponse } from "next/server";
import { z } from "zod";

import type { Json } from "@/lib/supabase/database.types";
import { getWorkspaceContext } from "@/lib/workspace";

const baseSchema = z.object({
  id: z.string().min(1),
});

const leadSchema = baseSchema.extend({
  entity: z.literal("lead"),
  payload: z.object({
    company: z.string().min(2),
    contact: z.string().min(2),
    email: z.string().email().optional().or(z.literal("")),
    source: z.string().min(1),
    status: z.enum(["new", "qualified", "proposal", "negotiation", "won", "lost"]),
    estimatedValue: z.coerce.number().min(0),
    painPoint: z.string().min(4),
    nextStep: z.string().min(2),
  }),
});

const clientSchema = baseSchema.extend({
  entity: z.literal("client"),
  payload: z.object({
    name: z.string().min(2),
    primaryContact: z.string().min(2),
    email: z.string().email().optional().or(z.literal("")),
    industry: z.string().min(2),
    health: z.enum(["strong", "stable", "at_risk"]),
    monthlyValue: z.coerce.number().min(0),
    summary: z.string().min(4),
  }),
});

const projectSchema = baseSchema.extend({
  entity: z.literal("project"),
  payload: z.object({
    name: z.string().min(2),
    summary: z.string().min(4),
    dueDate: z.string().min(4),
    priority: z.enum(["low", "medium", "high"]),
    status: z.enum(["planning", "active", "review", "done"]),
    progress: z.coerce.number().min(0).max(100),
  }),
});

const taskSchema = baseSchema.extend({
  entity: z.literal("task"),
  payload: z.object({
    title: z.string().min(2),
    dueAt: z.string().min(4),
    priority: z.enum(["low", "medium", "high"]),
    status: z.enum(["todo", "in_progress", "review", "done"]),
  }),
});

const contentSchema = baseSchema.extend({
  entity: z.literal("content"),
  payload: z.object({
    title: z.string().min(4),
    pillar: z.string().min(2),
    format: z.string().min(2),
    status: z.enum(["backlog", "drafting", "scheduled", "published"]),
    hook: z.string().min(4),
    cta: z.string().min(2),
  }),
});

const automationSchema = baseSchema.extend({
  entity: z.literal("automation"),
  payload: z.object({
    title: z.string().min(4),
    category: z.string().min(2),
    complexity: z.enum(["starter", "operator", "advanced"]),
    notes: z.string().min(4),
    tags: z.array(z.string()),
    apps: z.array(z.string()),
    workflowJson: z
      .string()
      .min(2)
      .transform((value, ctx) => {
        try {
          return JSON.parse(value) as Record<string, unknown>;
        } catch {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Workflow JSON must be valid JSON.",
          });
          return z.NEVER;
        }
      }),
  }),
});

const ideaSchema = baseSchema.extend({
  entity: z.literal("idea"),
  payload: z.object({
    title: z.string().min(4),
    audience: z.string().min(4),
    problem: z.string().min(8),
    stage: z.enum(["captured", "validated", "building", "parked"]),
    confidence: z.coerce.number().min(0).max(100),
    urgency: z.coerce.number().min(0).max(100),
  }),
});

const knowledgeSchema = baseSchema.extend({
  entity: z.literal("knowledge"),
  payload: z.object({
    title: z.string().min(4),
    category: z.string().min(2),
    summary: z.string().min(8),
    content: z.string().min(8),
    tags: z.array(z.string()),
  }),
});

const updateSchema = z.discriminatedUnion("entity", [
  leadSchema,
  clientSchema,
  projectSchema,
  taskSchema,
  contentSchema,
  automationSchema,
  ideaSchema,
  knowledgeSchema,
]);

const deleteSchema = z.object({
  entity: z.enum([
    "lead",
    "client",
    "project",
    "task",
    "content",
    "automation",
    "idea",
    "knowledge",
  ]),
  id: z.string().min(1),
});

async function getResolvedWorkspace() {
  const workspace = await getWorkspaceContext();

  if (workspace.reason === "not_authenticated") {
    return NextResponse.json(
      { error: "You need to sign in before updating records." },
      { status: 401 },
    );
  }

  if (workspace.reason === "schema_missing" || !workspace.context) {
    return NextResponse.json(
      {
        error:
          workspace.errorMessage ??
          "Supabase schema is not available yet. Apply the SQL migration first.",
      },
      { status: 503 },
    );
  }

  return workspace.context;
}

export async function PATCH(request: Request) {
  const workspace = await getResolvedWorkspace();
  if (workspace instanceof NextResponse) {
    return workspace;
  }

  const input = updateSchema.parse(await request.json());
  const { supabase, workspaceId } = workspace;

  switch (input.entity) {
    case "lead": {
      const { error } = await supabase
        .from("leads")
        .update({
          company_name: input.payload.company,
          contact_name: input.payload.contact,
          email: input.payload.email || null,
          source: input.payload.source,
          status: input.payload.status,
          estimated_value: input.payload.estimatedValue,
          pain_points: [input.payload.painPoint],
          next_step: input.payload.nextStep,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
    case "client": {
      const { error } = await supabase
        .from("clients")
        .update({
          name: input.payload.name,
          primary_contact_name: input.payload.primaryContact,
          primary_contact_email: input.payload.email || null,
          industry: input.payload.industry,
          health: input.payload.health,
          monthly_value: input.payload.monthlyValue,
          summary: input.payload.summary,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
    case "project": {
      const { error } = await supabase
        .from("projects")
        .update({
          name: input.payload.name,
          description: input.payload.summary,
          due_date: input.payload.dueDate,
          priority: input.payload.priority,
          status: input.payload.status,
          progress: input.payload.progress,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
    case "task": {
      const { error } = await supabase
        .from("tasks")
        .update({
          title: input.payload.title,
          due_at: input.payload.dueAt,
          priority: input.payload.priority,
          status: input.payload.status,
          completed_at: input.payload.status === "done" ? new Date().toISOString() : null,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
    case "content": {
      const { error } = await supabase
        .from("content_ideas")
        .update({
          title: input.payload.title,
          pillar: input.payload.pillar,
          format: input.payload.format,
          status: input.payload.status,
          hook: input.payload.hook,
          cta: input.payload.cta,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
    case "automation": {
      const { error } = await supabase
        .from("automation_templates")
        .update({
          title: input.payload.title,
          category: input.payload.category,
          complexity: input.payload.complexity,
          notes: input.payload.notes,
          tags: input.payload.tags,
          apps_used: input.payload.apps,
          workflow_json: input.payload.workflowJson as Json,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
    case "idea": {
      const { error } = await supabase
        .from("saas_opportunities")
        .update({
          title: input.payload.title,
          audience: input.payload.audience,
          problem: input.payload.problem,
          stage: input.payload.stage,
          confidence_score: input.payload.confidence,
          urgency_score: input.payload.urgency,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
    case "knowledge": {
      const { error } = await supabase
        .from("knowledge_documents")
        .update({
          title: input.payload.title,
          category: input.payload.category,
          summary: input.payload.summary,
          content: input.payload.content,
          tags: input.payload.tags,
        })
        .eq("id", input.id)
        .eq("workspace_id", workspaceId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }
  }
}

export async function DELETE(request: Request) {
  const workspace = await getResolvedWorkspace();
  if (workspace instanceof NextResponse) {
    return workspace;
  }

  const { entity, id } = deleteSchema.parse(await request.json());
  const { supabase, workspaceId } = workspace;

  const table = {
    lead: "leads",
    client: "clients",
    project: "projects",
    task: "tasks",
    content: "content_ideas",
    automation: "automation_templates",
    idea: "saas_opportunities",
    knowledge: "knowledge_documents",
  }[entity];

  const { error } = await supabase.from(table).delete().eq("id", id).eq("workspace_id", workspaceId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
