import { NextResponse } from "next/server";
import { z } from "zod";

import type { Json } from "@/lib/supabase/database.types";
import { getWorkspaceContext } from "@/lib/workspace";

const leadSchema = z.object({
  entity: z.literal("lead"),
  payload: z.object({
    company: z.string().min(2),
    contact: z.string().min(2),
    email: z.string().email().optional().or(z.literal("")),
    painPoint: z.string().min(8),
    source: z.string().optional(),
    nextStep: z.string().optional(),
  }),
});

const clientSchema = z.object({
  entity: z.literal("client"),
  payload: z.object({
    name: z.string().min(2),
    primaryContact: z.string().min(2),
    email: z.string().email().optional().or(z.literal("")),
    industry: z.string().min(2),
    summary: z.string().min(8),
  }),
});

const projectSchema = z.object({
  entity: z.literal("project"),
  payload: z.object({
    name: z.string().min(2),
    summary: z.string().min(8),
    dueDate: z.string().min(4),
    priority: z.enum(["low", "medium", "high"]),
  }),
});

const taskSchema = z.object({
  entity: z.literal("task"),
  payload: z.object({
    title: z.string().min(2),
    dueAt: z.string().min(4),
    priority: z.enum(["low", "medium", "high"]),
  }),
});

const contentIdeaSchema = z.object({
  entity: z.literal("content"),
  payload: z.object({
    title: z.string().min(4),
    pillar: z.string().min(2),
    format: z.string().min(2),
    hook: z.string().min(8),
    cta: z.string().min(2),
  }),
});

const automationSchema = z.object({
  entity: z.literal("automation"),
  payload: z.object({
    title: z.string().min(4),
    category: z.string().min(2),
    complexity: z.enum(["starter", "operator", "advanced"]),
    notes: z.string().min(8),
    tags: z.array(z.string()).default([]),
    apps: z.array(z.string()).default([]),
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

const ideaSchema = z.object({
  entity: z.literal("idea"),
  payload: z.object({
    title: z.string().min(4),
    audience: z.string().min(4),
    problem: z.string().min(8),
  }),
});

const knowledgeSchema = z.object({
  entity: z.literal("knowledge"),
  payload: z.object({
    title: z.string().min(4),
    category: z.string().min(2),
    summary: z.string().min(8),
    content: z.string().min(8),
  }),
});

const schema = z.discriminatedUnion("entity", [
  leadSchema,
  clientSchema,
  projectSchema,
  taskSchema,
  contentIdeaSchema,
  automationSchema,
  ideaSchema,
  knowledgeSchema,
]);

export async function POST(request: Request) {
  const workspace = await getWorkspaceContext();

  if (workspace.reason === "not_authenticated") {
    return NextResponse.json(
      { error: "You need to sign in before creating data." },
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

  const input = schema.parse(await request.json());
  const { supabase, workspaceId, userId } = workspace.context;

  switch (input.entity) {
    case "lead": {
      const { data, error } = await supabase
        .from("leads")
        .insert({
          workspace_id: workspaceId,
          company_name: input.payload.company,
          contact_name: input.payload.contact,
          email: input.payload.email || null,
          source: input.payload.source ?? "manual",
          status: "new",
          score: 55,
          pain_points: [input.payload.painPoint],
          next_step: input.payload.nextStep ?? "Review and qualify",
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
    case "client": {
      const { data, error } = await supabase
        .from("clients")
        .insert({
          workspace_id: workspaceId,
          name: input.payload.name,
          primary_contact_name: input.payload.primaryContact,
          primary_contact_email: input.payload.email || null,
          industry: input.payload.industry,
          summary: input.payload.summary,
          health: "stable",
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
    case "project": {
      const { data, error } = await supabase
        .from("projects")
        .insert({
          workspace_id: workspaceId,
          name: input.payload.name,
          description: input.payload.summary,
          due_date: input.payload.dueDate,
          priority: input.payload.priority,
          status: "planning",
          progress: 0,
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
    case "task": {
      const { data, error } = await supabase
        .from("tasks")
        .insert({
          workspace_id: workspaceId,
          title: input.payload.title,
          due_at: input.payload.dueAt,
          priority: input.payload.priority,
          status: "todo",
          assignee_id: userId,
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
    case "content": {
      const { data, error } = await supabase
        .from("content_ideas")
        .insert({
          workspace_id: workspaceId,
          title: input.payload.title,
          pillar: input.payload.pillar,
          format: input.payload.format,
          hook: input.payload.hook,
          cta: input.payload.cta,
          status: "backlog",
          score: 70,
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
    case "automation": {
      const { data, error } = await supabase
        .from("automation_templates")
        .insert({
          workspace_id: workspaceId,
          title: input.payload.title,
          category: input.payload.category,
          complexity: input.payload.complexity,
          notes: input.payload.notes,
          tags: input.payload.tags,
          apps_used: input.payload.apps,
          workflow_json: input.payload.workflowJson as Json,
          favorite: false,
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
    case "idea": {
      const { data, error } = await supabase
        .from("saas_opportunities")
        .insert({
          workspace_id: workspaceId,
          title: input.payload.title,
          audience: input.payload.audience,
          problem: input.payload.problem,
          stage: "captured",
          confidence_score: 60,
          urgency_score: 60,
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
    case "knowledge": {
      const { data, error } = await supabase
        .from("knowledge_documents")
        .insert({
          workspace_id: workspaceId,
          title: input.payload.title,
          category: input.payload.category,
          summary: input.payload.summary,
          content: input.payload.content,
          tags: [],
        })
        .select("id")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      return NextResponse.json({ ok: true, id: data.id });
    }
  }
}
