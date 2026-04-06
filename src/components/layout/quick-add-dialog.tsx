"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { toast } from "sonner";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { type QuickAddEntity, useUiStore } from "@/store/ui-store";

const entityLabels: Record<QuickAddEntity, string> = {
  lead: "Lead",
  client: "Client",
  project: "Project",
  task: "Task",
  content: "Content idea",
  automation: "Automation",
  idea: "SaaS idea",
  knowledge: "Knowledge doc",
};

async function createWorkspaceEntity(entity: QuickAddEntity, payload: Record<string, unknown>) {
  const response = await fetch("/api/workspace/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ entity, payload }),
  });

  const json = (await response.json()) as { error?: string; id?: string };

  if (!response.ok) {
    throw new Error(json.error ?? "Create action failed");
  }

  return json;
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
      />
    </div>
  );
}

function AreaField({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Textarea id={name} name={name} placeholder={placeholder} required />
    </div>
  );
}

export function QuickAddDialog() {
  const router = useRouter();
  const quickAddOpen = useUiStore((state) => state.quickAddOpen);
  const quickAddEntity = useUiStore((state) => state.quickAddEntity);
  const setQuickAddOpen = useUiStore((state) => state.setQuickAddOpen);
  const setQuickAddEntity = useUiStore((state) => state.setQuickAddEntity);

  const mutation = useMutation({
    mutationFn: async ({
      entity,
      payload,
    }: {
      entity: QuickAddEntity;
      payload: Record<string, unknown>;
    }) => createWorkspaceEntity(entity, payload),
    onSuccess: (_, variables) => {
      toast.success(`${entityLabels[variables.entity]} created`);
      setQuickAddOpen(false);
      router.refresh();
    },
    onError: (error) => {
      toast.error("Could not save record", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  const handleSubmit = (entity: QuickAddEntity) => async (formData: FormData) => {
    const payload = Object.fromEntries(formData.entries()) as Record<string, unknown>;

    if (entity === "automation") {
      payload.tags = String(payload.tags ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
      payload.apps = String(payload.apps ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    mutation.mutate({ entity, payload });
  };

  const description = useMemo(
    () =>
      `Create a new ${entityLabels[quickAddEntity].toLowerCase()} directly in your workspace and refresh the live views immediately.`,
    [quickAddEntity],
  );

  return (
    <Dialog open={quickAddOpen} onOpenChange={setQuickAddOpen}>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Quick add</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <Tabs value={quickAddEntity} onValueChange={(value) => setQuickAddEntity(value as QuickAddEntity)}>
          <TabsList className="flex h-auto w-full flex-wrap gap-2 rounded-[24px] bg-slate-100 p-2">
            {Object.entries(entityLabels).map(([key, label]) => (
              <TabsTrigger key={key} value={key} className="rounded-full">
                {label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="lead">
            <form action={handleSubmit("lead")} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label="Company" name="company" placeholder="Nova Clinics" />
                <FormField label="Contact" name="contact" placeholder="Amira Bennani" />
              </div>
              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="contact@company.com"
                required={false}
              />
              <AreaField label="Pain point" name="painPoint" placeholder="What problem are they trying to solve?" />
              <FormField label="Source" name="source" placeholder="Referral" />
              <FormField label="Next step" name="nextStep" placeholder="Book discovery call" />
              <Button disabled={mutation.isPending} type="submit">Create lead</Button>
            </form>
          </TabsContent>

          <TabsContent value="client">
            <form action={handleSubmit("client")} className="space-y-4">
              <FormField label="Client name" name="name" placeholder="Auralis Media" />
              <FormField label="Primary contact" name="primaryContact" placeholder="Nadia Faris" />
              <FormField
                label="Contact email"
                name="email"
                type="email"
                placeholder="nadia@auralis.com"
                required={false}
              />
              <FormField label="Industry" name="industry" placeholder="Media" />
              <AreaField label="Summary" name="summary" placeholder="Relationship notes and current scope" />
              <Button disabled={mutation.isPending} type="submit">Create client</Button>
            </form>
          </TabsContent>

          <TabsContent value="project">
            <form action={handleSubmit("project")} className="space-y-4">
              <FormField label="Project name" name="name" placeholder="Sales Follow-up Automation" />
              <AreaField label="Summary" name="summary" placeholder="What outcome should this project drive?" />
              <FormField label="Due date" name="dueDate" type="date" />
              <FormField label="Priority" name="priority" defaultValue="medium" />
              <Button disabled={mutation.isPending} type="submit">Create project</Button>
            </form>
          </TabsContent>

          <TabsContent value="task">
            <form action={handleSubmit("task")} className="space-y-4">
              <FormField label="Task title" name="title" placeholder="Review webhook mapping" />
              <FormField label="Due date" name="dueAt" type="date" />
              <FormField label="Priority" name="priority" defaultValue="medium" />
              <Button disabled={mutation.isPending} type="submit">Create task</Button>
            </form>
          </TabsContent>

          <TabsContent value="content">
            <form action={handleSubmit("content")} className="space-y-4">
              <FormField label="Title" name="title" placeholder="The hidden cost of scattered lead channels" />
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label="Pillar" name="pillar" placeholder="Education" />
                <FormField label="Format" name="format" placeholder="LinkedIn carousel" />
              </div>
              <AreaField label="Hook" name="hook" placeholder="Strong opening angle" />
              <FormField label="CTA" name="cta" placeholder="Invite them to ask for an audit" />
              <Button disabled={mutation.isPending} type="submit">Save content idea</Button>
            </form>
          </TabsContent>

          <TabsContent value="automation">
            <form action={handleSubmit("automation")} className="space-y-4">
              <FormField label="Title" name="title" placeholder="Lead enrichment and routing" />
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label="Category" name="category" placeholder="Sales ops" />
                <FormField label="Complexity" name="complexity" defaultValue="operator" />
              </div>
              <AreaField label="Notes" name="notes" placeholder="How the workflow works and when to reuse it" />
              <FormField label="Tags" name="tags" placeholder="hubspot, slack, ai" />
              <FormField label="Apps" name="apps" placeholder="Webhook, Supabase, Slack" />
              <AreaField
                label="n8n workflow JSON"
                name="workflowJson"
                placeholder='Paste the full n8n workflow JSON here, for example: {"name":"Workflow","nodes":[],"connections":{}}'
              />
              <Button disabled={mutation.isPending} type="submit">Save automation</Button>
            </form>
          </TabsContent>

          <TabsContent value="idea">
            <form action={handleSubmit("idea")} className="space-y-4">
              <FormField label="Title" name="title" placeholder="Inquiry Recovery Copilot" />
              <FormField label="Audience" name="audience" placeholder="Agency founders" />
              <AreaField label="Problem" name="problem" placeholder="What repeated pain is this product solving?" />
              <Button disabled={mutation.isPending} type="submit">Save SaaS idea</Button>
            </form>
          </TabsContent>

          <TabsContent value="knowledge">
            <form action={handleSubmit("knowledge")} className="space-y-4">
              <FormField label="Title" name="title" placeholder="Client discovery call framework" />
              <FormField label="Category" name="category" placeholder="Sales" />
              <AreaField label="Summary" name="summary" placeholder="Short summary for quick retrieval" />
              <AreaField label="Content" name="content" placeholder="Full note or SOP body" />
              <Button disabled={mutation.isPending} type="submit">Save knowledge doc</Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
