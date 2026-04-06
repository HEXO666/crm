import { AutomationGrid } from "@/components/automations/automation-grid";
import { getAutomationTemplates } from "@/lib/data/company";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";

export default async function AutomationsPage() {
  const automationTemplates = await getAutomationTemplates();

  return (
    <PageShell
      eyebrow="Automations"
      title="n8n workflow archive"
      description="Store reusable workflow JSON, notes, app mappings, and complexity so good systems turn into repeatable assets."
      action={<OpenQuickAddButton entity="automation" label="New template" />}
    >
      <AutomationGrid automationTemplates={automationTemplates} />
    </PageShell>
  );
}
