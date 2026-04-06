import { LeadCaptureForm } from "@/components/forms/lead-capture-form";
import { LeadsTable } from "@/components/crm/leads-table";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";
import { getLeads } from "@/lib/data/company";

export default async function CrmPage() {
  const leads = await getLeads();

  return (
    <PageShell
      eyebrow="CRM"
      title="Lead pipeline and qualification"
      description="Keep the founder sales loop tight: capture pain, track value, and make the next move explicit."
      action={<OpenQuickAddButton entity="lead" label="New lead" />}
    >
      <div className="grid gap-4 xl:grid-cols-[0.88fr_1.12fr]">
        <LeadCaptureForm />
        <LeadsTable leads={leads} />
      </div>
    </PageShell>
  );
}
