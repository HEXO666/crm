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
      <div className="grid gap-4 lg:grid-cols-3">
        {automationTemplates.map((template) => (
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
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
