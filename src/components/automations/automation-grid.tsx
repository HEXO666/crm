"use client";

import { useState } from "react";

import { ExportTemplateButton } from "@/components/automations/export-template-button";
import { RecordActions } from "@/components/records/record-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { AutomationTemplate } from "@/types/domain";

export function AutomationGrid({
  automationTemplates: initialAutomationTemplates,
}: {
  automationTemplates: AutomationTemplate[];
}) {
  const [automationTemplates, setAutomationTemplates] = useState(initialAutomationTemplates);

  if (automationTemplates.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-lg font-semibold text-slate-950">No automation templates yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Add your first n8n template and paste its raw workflow JSON so it can be archived and exported later.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {automationTemplates.map((template) => {
        const nodeCount = Array.isArray(template.workflowJson?.nodes)
          ? template.workflowJson.nodes.length
          : 0;

        return (
          <Card key={template.id}>
            <CardHeader className="gap-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle>{template.title}</CardTitle>
                    {template.favorite ? <Badge variant="success">favorite</Badge> : null}
                  </div>
                  <CardDescription>
                    {template.category} · {template.complexity}
                  </CardDescription>
                </div>
                <RecordActions
                  entity="automation"
                  record={template}
                  onUpdated={(updated) =>
                    setAutomationTemplates((current) =>
                      current.map((item) =>
                        item.id === template.id ? (updated as AutomationTemplate) : item,
                      ),
                    )
                  }
                  onDeleted={(id) =>
                    setAutomationTemplates((current) => current.filter((item) => item.id !== id))
                  }
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-6 text-slate-500">{template.description}</p>
              <div className="flex flex-wrap gap-2">
                {template.apps.map((app) => (
                  <Badge key={app} variant="muted">
                    {app}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {template.tags.map((tag) => (
                  <Badge key={tag} variant="info">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-col gap-3 rounded-[18px] bg-slate-50 px-4 py-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  {template.workflowJson
                    ? `JSON attached · ${nodeCount} node${nodeCount === 1 ? "" : "s"}`
                    : "No JSON attached"}
                </span>
                <ExportTemplateButton title={template.title} workflowJson={template.workflowJson} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
