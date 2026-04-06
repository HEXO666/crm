"use client";

import { useMutation } from "@tanstack/react-query";
import { PencilLine, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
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

type RecordEntity =
  | "lead"
  | "client"
  | "project"
  | "task"
  | "content"
  | "automation"
  | "idea"
  | "knowledge";

type RecordShape =
  | Lead
  | Client
  | Project
  | Task
  | ContentIdea
  | AutomationTemplate
  | SaasIdea
  | KnowledgeDocument;

type FormValues = Record<string, string>;

const entityLabels: Record<RecordEntity, string> = {
  lead: "lead",
  client: "client",
  project: "project",
  task: "task",
  content: "content idea",
  automation: "automation template",
  idea: "SaaS idea",
  knowledge: "knowledge document",
};

function tagsToString(items: string[]) {
  return items.join(", ");
}

function buildInitialValues(entity: RecordEntity, record: RecordShape): FormValues {
  switch (entity) {
    case "lead": {
      const lead = record as Lead;
      return {
        company: lead.company,
        contact: lead.contact,
        email: lead.email,
        source: lead.source,
        status: lead.status,
        estimatedValue: String(lead.estimatedValue),
        painPoint: lead.painPoint,
        nextStep: lead.nextStep,
      };
    }
    case "client": {
      const client = record as Client;
      return {
        name: client.name,
        primaryContact: client.primaryContact,
        email: client.email ?? "",
        industry: client.industry,
        health: client.health,
        monthlyValue: String(client.monthlyValue),
        summary: client.summary,
      };
    }
    case "project": {
      const project = record as Project;
      return {
        name: project.name,
        summary: project.summary,
        dueDate: project.dueDate,
        priority: project.priority,
        status: project.status,
        progress: String(project.progress),
      };
    }
    case "task": {
      const task = record as Task;
      return {
        title: task.title,
        dueAt: task.dueAt,
        priority: task.priority,
        status: task.status,
      };
    }
    case "content": {
      const content = record as ContentIdea;
      return {
        title: content.title,
        pillar: content.pillar,
        format: content.format,
        status: content.status,
        hook: content.hook,
        cta: content.cta,
      };
    }
    case "automation": {
      const automation = record as AutomationTemplate;
      return {
        title: automation.title,
        category: automation.category,
        complexity: automation.complexity,
        notes: automation.description,
        tags: tagsToString(automation.tags),
        apps: tagsToString(automation.apps),
        workflowJson: JSON.stringify(automation.workflowJson ?? {}, null, 2),
      };
    }
    case "idea": {
      const idea = record as SaasIdea;
      return {
        title: idea.title,
        audience: idea.audience,
        problem: idea.problem,
        stage: idea.stage,
        confidence: String(idea.confidence),
        urgency: String(idea.urgency),
      };
    }
    case "knowledge": {
      const document = record as KnowledgeDocument;
      return {
        title: document.title,
        category: document.category,
        summary: document.summary,
        content: document.content,
        tags: tagsToString(document.tags),
      };
    }
  }
}

function parseCommaList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildPayload(entity: RecordEntity, values: FormValues) {
  switch (entity) {
    case "lead":
      return {
        company: values.company,
        contact: values.contact,
        email: values.email,
        source: values.source,
        status: values.status,
        estimatedValue: Number(values.estimatedValue || 0),
        painPoint: values.painPoint,
        nextStep: values.nextStep,
      };
    case "client":
      return {
        name: values.name,
        primaryContact: values.primaryContact,
        email: values.email,
        industry: values.industry,
        health: values.health,
        monthlyValue: Number(values.monthlyValue || 0),
        summary: values.summary,
      };
    case "project":
      return {
        name: values.name,
        summary: values.summary,
        dueDate: values.dueDate,
        priority: values.priority,
        status: values.status,
        progress: Number(values.progress || 0),
      };
    case "task":
      return {
        title: values.title,
        dueAt: values.dueAt,
        priority: values.priority,
        status: values.status,
      };
    case "content":
      return {
        title: values.title,
        pillar: values.pillar,
        format: values.format,
        status: values.status,
        hook: values.hook,
        cta: values.cta,
      };
    case "automation":
      return {
        title: values.title,
        category: values.category,
        complexity: values.complexity,
        notes: values.notes,
        tags: parseCommaList(values.tags),
        apps: parseCommaList(values.apps),
        workflowJson: values.workflowJson,
      };
    case "idea":
      return {
        title: values.title,
        audience: values.audience,
        problem: values.problem,
        stage: values.stage,
        confidence: Number(values.confidence || 0),
        urgency: Number(values.urgency || 0),
      };
    case "knowledge":
      return {
        title: values.title,
        category: values.category,
        summary: values.summary,
        content: values.content,
        tags: parseCommaList(values.tags),
      };
  }
}

function buildUpdatedRecord(entity: RecordEntity, record: RecordShape, values: FormValues): RecordShape {
  switch (entity) {
    case "lead": {
      const lead = record as Lead;
      return {
        ...lead,
        company: values.company,
        contact: values.contact,
        email: values.email,
        source: values.source,
        status: values.status as Lead["status"],
        estimatedValue: Number(values.estimatedValue || 0),
        painPoint: values.painPoint,
        nextStep: values.nextStep,
      };
    }
    case "client": {
      const client = record as Client;
      return {
        ...client,
        name: values.name,
        primaryContact: values.primaryContact,
        email: values.email,
        industry: values.industry,
        health: values.health as Client["health"],
        monthlyValue: Number(values.monthlyValue || 0),
        summary: values.summary,
      };
    }
    case "project": {
      const project = record as Project;
      return {
        ...project,
        name: values.name,
        summary: values.summary,
        dueDate: values.dueDate,
        priority: values.priority as Project["priority"],
        status: values.status as Project["status"],
        progress: Number(values.progress || 0),
      };
    }
    case "task": {
      const task = record as Task;
      return {
        ...task,
        title: values.title,
        dueAt: values.dueAt,
        priority: values.priority as Task["priority"],
        status: values.status as Task["status"],
      };
    }
    case "content": {
      const content = record as ContentIdea;
      return {
        ...content,
        title: values.title,
        pillar: values.pillar,
        format: values.format,
        status: values.status as ContentIdea["status"],
        hook: values.hook,
        cta: values.cta,
      };
    }
    case "automation": {
      const automation = record as AutomationTemplate;
      return {
        ...automation,
        title: values.title,
        category: values.category,
        complexity: values.complexity as AutomationTemplate["complexity"],
        description: values.notes,
        tags: parseCommaList(values.tags),
        apps: parseCommaList(values.apps),
        workflowJson: JSON.parse(values.workflowJson || "{}") as Record<string, unknown>,
      };
    }
    case "idea": {
      const idea = record as SaasIdea;
      return {
        ...idea,
        title: values.title,
        audience: values.audience,
        problem: values.problem,
        stage: values.stage as SaasIdea["stage"],
        confidence: Number(values.confidence || 0),
        urgency: Number(values.urgency || 0),
      };
    }
    case "knowledge": {
      const document = record as KnowledgeDocument;
      return {
        ...document,
        title: values.title,
        category: values.category,
        summary: values.summary,
        content: values.content,
        tags: parseCommaList(values.tags),
        updatedAt: new Date().toISOString().slice(0, 10),
      };
    }
  }
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function AreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Textarea value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string }>;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder={label} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function RecordFields({
  entity,
  values,
  setValue,
}: {
  entity: RecordEntity;
  values: FormValues;
  setValue: (key: string, value: string) => void;
}) {
  switch (entity) {
    case "lead":
      return (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Company" value={values.company} onChange={(value) => setValue("company", value)} />
            <TextField label="Contact" value={values.contact} onChange={(value) => setValue("contact", value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Email" type="email" value={values.email} onChange={(value) => setValue("email", value)} />
            <TextField label="Source" value={values.source} onChange={(value) => setValue("source", value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Status"
              value={values.status}
              onChange={(value) => setValue("status", value)}
              options={[
                { label: "New", value: "new" },
                { label: "Qualified", value: "qualified" },
                { label: "Proposal", value: "proposal" },
                { label: "Negotiation", value: "negotiation" },
                { label: "Won", value: "won" },
                { label: "Lost", value: "lost" },
              ]}
            />
            <TextField
              label="Estimated value"
              type="number"
              value={values.estimatedValue}
              onChange={(value) => setValue("estimatedValue", value)}
            />
          </div>
          <AreaField label="Pain point" value={values.painPoint} onChange={(value) => setValue("painPoint", value)} />
          <TextField label="Next step" value={values.nextStep} onChange={(value) => setValue("nextStep", value)} />
        </>
      );
    case "client":
      return (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Client name" value={values.name} onChange={(value) => setValue("name", value)} />
            <TextField
              label="Primary contact"
              value={values.primaryContact}
              onChange={(value) => setValue("primaryContact", value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Email" type="email" value={values.email} onChange={(value) => setValue("email", value)} />
            <TextField label="Industry" value={values.industry} onChange={(value) => setValue("industry", value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Health"
              value={values.health}
              onChange={(value) => setValue("health", value)}
              options={[
                { label: "Strong", value: "strong" },
                { label: "Stable", value: "stable" },
                { label: "At risk", value: "at_risk" },
              ]}
            />
            <TextField
              label="Monthly value"
              type="number"
              value={values.monthlyValue}
              onChange={(value) => setValue("monthlyValue", value)}
            />
          </div>
          <AreaField label="Summary" value={values.summary} onChange={(value) => setValue("summary", value)} />
        </>
      );
    case "project":
      return (
        <>
          <TextField label="Project name" value={values.name} onChange={(value) => setValue("name", value)} />
          <AreaField label="Summary" value={values.summary} onChange={(value) => setValue("summary", value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Due date" type="date" value={values.dueDate} onChange={(value) => setValue("dueDate", value)} />
            <TextField
              label="Progress %"
              type="number"
              value={values.progress}
              onChange={(value) => setValue("progress", value)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Priority"
              value={values.priority}
              onChange={(value) => setValue("priority", value)}
              options={[
                { label: "Low", value: "low" },
                { label: "Medium", value: "medium" },
                { label: "High", value: "high" },
              ]}
            />
            <SelectField
              label="Status"
              value={values.status}
              onChange={(value) => setValue("status", value)}
              options={[
                { label: "Planning", value: "planning" },
                { label: "Active", value: "active" },
                { label: "In review", value: "review" },
                { label: "Done", value: "done" },
              ]}
            />
          </div>
        </>
      );
    case "task":
      return (
        <>
          <TextField label="Task title" value={values.title} onChange={(value) => setValue("title", value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Due date" type="date" value={values.dueAt} onChange={(value) => setValue("dueAt", value)} />
            <SelectField
              label="Priority"
              value={values.priority}
              onChange={(value) => setValue("priority", value)}
              options={[
                { label: "Low", value: "low" },
                { label: "Medium", value: "medium" },
                { label: "High", value: "high" },
              ]}
            />
          </div>
          <SelectField
            label="Status"
            value={values.status}
            onChange={(value) => setValue("status", value)}
            options={[
              { label: "To do", value: "todo" },
              { label: "In progress", value: "in_progress" },
              { label: "In review", value: "review" },
              { label: "Done", value: "done" },
            ]}
          />
        </>
      );
    case "content":
      return (
        <>
          <TextField label="Title" value={values.title} onChange={(value) => setValue("title", value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Pillar" value={values.pillar} onChange={(value) => setValue("pillar", value)} />
            <TextField label="Format" value={values.format} onChange={(value) => setValue("format", value)} />
          </div>
          <SelectField
            label="Status"
            value={values.status}
            onChange={(value) => setValue("status", value)}
            options={[
              { label: "Backlog", value: "backlog" },
              { label: "Drafting", value: "drafting" },
              { label: "Scheduled", value: "scheduled" },
              { label: "Published", value: "published" },
            ]}
          />
          <AreaField label="Hook" value={values.hook} onChange={(value) => setValue("hook", value)} />
          <TextField label="CTA" value={values.cta} onChange={(value) => setValue("cta", value)} />
        </>
      );
    case "automation":
      return (
        <>
          <TextField label="Title" value={values.title} onChange={(value) => setValue("title", value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Category" value={values.category} onChange={(value) => setValue("category", value)} />
            <SelectField
              label="Complexity"
              value={values.complexity}
              onChange={(value) => setValue("complexity", value)}
              options={[
                { label: "Starter", value: "starter" },
                { label: "Operator", value: "operator" },
                { label: "Advanced", value: "advanced" },
              ]}
            />
          </div>
          <AreaField label="Notes" value={values.notes} onChange={(value) => setValue("notes", value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Tags" value={values.tags} onChange={(value) => setValue("tags", value)} />
            <TextField label="Apps" value={values.apps} onChange={(value) => setValue("apps", value)} />
          </div>
          <AreaField
            label="n8n workflow JSON"
            value={values.workflowJson}
            onChange={(value) => setValue("workflowJson", value)}
          />
        </>
      );
    case "idea":
      return (
        <>
          <TextField label="Title" value={values.title} onChange={(value) => setValue("title", value)} />
          <TextField label="Audience" value={values.audience} onChange={(value) => setValue("audience", value)} />
          <AreaField label="Problem" value={values.problem} onChange={(value) => setValue("problem", value)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Stage"
              value={values.stage}
              onChange={(value) => setValue("stage", value)}
              options={[
                { label: "Captured", value: "captured" },
                { label: "Validated", value: "validated" },
                { label: "Building", value: "building" },
                { label: "Parked", value: "parked" },
              ]}
            />
            <TextField
              label="Confidence %"
              type="number"
              value={values.confidence}
              onChange={(value) => setValue("confidence", value)}
            />
          </div>
          <TextField label="Urgency %" type="number" value={values.urgency} onChange={(value) => setValue("urgency", value)} />
        </>
      );
    case "knowledge":
      return (
        <>
          <TextField label="Title" value={values.title} onChange={(value) => setValue("title", value)} />
          <TextField label="Category" value={values.category} onChange={(value) => setValue("category", value)} />
          <AreaField label="Summary" value={values.summary} onChange={(value) => setValue("summary", value)} />
          <AreaField label="Content" value={values.content} onChange={(value) => setValue("content", value)} />
          <TextField label="Tags" value={values.tags} onChange={(value) => setValue("tags", value)} />
        </>
      );
  }
}

export function RecordActions({
  entity,
  record,
  onUpdated,
  onDeleted,
  compact = false,
}: {
  entity: RecordEntity;
  record: RecordShape;
  onUpdated: (record: RecordShape) => void;
  onDeleted: (id: string) => void;
  compact?: boolean;
}) {
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const initialValues = useMemo(() => buildInitialValues(entity, record), [entity, record]);
  const [values, setValues] = useState<FormValues>(initialValues);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const updateMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/workspace/records", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          entity,
          id: record.id,
          payload: buildPayload(entity, values),
        }),
      });

      const json = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(json.error ?? "Could not update record");
      }
    },
    onSuccess: () => {
      onUpdated(buildUpdatedRecord(entity, record, values));
      setEditOpen(false);
      toast.success(`${entityLabels[entity]} updated`);
      router.refresh();
    },
    onError: (error) => {
      toast.error("Could not update record", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/workspace/records", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          entity,
          id: record.id,
        }),
      });

      const json = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(json.error ?? "Could not delete record");
      }
    },
    onSuccess: () => {
      onDeleted(record.id);
      setDeleteOpen(false);
      toast.success(`${entityLabels[entity]} deleted`);
      router.refresh();
    },
    onError: (error) => {
      toast.error("Could not delete record", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  return (
    <>
      <div className={compact ? "flex items-center gap-1" : "flex flex-wrap items-center gap-2"}>
        <Button
          type="button"
          variant="ghost"
          size={compact ? "icon" : "sm"}
          onClick={() => setEditOpen(true)}
          aria-label={`Edit ${entityLabels[entity]}`}
        >
          <PencilLine className="size-4" />
          {compact ? null : "Edit"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size={compact ? "icon" : "sm"}
          onClick={() => setDeleteOpen(true)}
          className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
          aria-label={`Delete ${entityLabels[entity]}`}
        >
          <Trash2 className="size-4" />
          {compact ? null : "Delete"}
        </Button>
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit {entityLabels[entity]}</DialogTitle>
            <DialogDescription>
              Update the saved details and apply changes immediately across the workspace.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              updateMutation.mutate();
            }}
          >
            <RecordFields
              entity={entity}
              values={values}
              setValue={(key, value) =>
                setValues((current) => ({
                  ...current,
                  [key]: value,
                }))
              }
            />
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => setEditOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Delete {entityLabels[entity]}?</DialogTitle>
            <DialogDescription>
              This removes the record from your workspace. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => deleteMutation.mutate()}
              disabled={deleteMutation.isPending}
              className="bg-rose-600 text-white hover:bg-rose-700"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
