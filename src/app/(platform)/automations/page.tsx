import { ExportTemplateButton } from "@/components/automations/export-template-button";
import { getAutomationTemplates } from "@/lib/data/company";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AutomationsPage() {
  const automationTemplates = await getAutomationTemplates();

  return (
    <PageShell
      eyebrow="Automations"
      title="n8n workflow archive"
      description="Store reusable workflow JSON, notes, app mappings, and complexity so good systems turn into repeatable assets."
      action={<OpenQuickAddButton entity="automation" label="New template" />}
    >
      {automationTemplates.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-lg font-semibold text-slate-950">No automation templates yet</p>
              <p className="mt-2 text-sm text-slate-500">
                Add your first n8n template and paste its raw workflow JSON so it can be archived and exported later.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {automationTemplates.map((template) => {
            const nodeCount = Array.isArray(template.workflowJson?.nodes)
              ? template.workflowJson.nodes.length
              : 0;

            return (
              <Card key={template.id}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle>{template.title}</CardTitle>
                    {template.favorite ? <Badge variant="success">favorite</Badge> : null}
                  </div>
                  <CardDescription>
                    {template.category} · {template.complexity}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-7 text-slate-500">{template.description}</p>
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
                  <div className="flex items-center justify-between rounded-[20px] bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    <span>
                      {template.workflowJson ? `JSON attached · ${nodeCount} node${nodeCount === 1 ? "" : "s"}` : "No JSON attached"}
                    </span>
                    <ExportTemplateButton title={template.title} workflowJson={template.workflowJson} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </PageShell>
  );
}
