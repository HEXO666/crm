import { LeadCaptureForm } from "@/components/forms/lead-capture-form";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { StatusBadge } from "@/components/common/status-badge";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLeads } from "@/lib/data/company";
import { formatCurrency } from "@/lib/utils";

export default async function CrmPage() {
  const leads = await getLeads();

  return (
    <PageShell
      eyebrow="CRM"
      title="Lead pipeline and qualification"
      description="Keep the founder sales loop tight: capture pain, track value, and make the next move explicit."
      action={<OpenQuickAddButton entity="lead" label="New lead" />}
    >
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <LeadCaptureForm />
        <Card>
          <CardHeader>
            <CardTitle>Open pipeline</CardTitle>
            <CardDescription>
              Every lead has a current value hypothesis and a specific next touchpoint.
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="text-slate-400">
                  <tr>
                    <th className="pb-4 font-medium">Company</th>
                    <th className="pb-4 font-medium">Status</th>
                    <th className="pb-4 font-medium">Source</th>
                    <th className="pb-4 font-medium">Value</th>
                    <th className="pb-4 font-medium">Next step</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-t border-slate-100">
                      <td className="py-4">
                        <div>
                          <p className="font-medium text-slate-950">{lead.company}</p>
                          <p className="text-slate-500">{lead.contact}</p>
                        </div>
                      </td>
                      <td className="py-4">
                        <StatusBadge value={lead.status} />
                      </td>
                      <td className="py-4 text-slate-600">{lead.source}</td>
                      <td className="py-4 text-slate-900">{formatCurrency(lead.estimatedValue)}</td>
                      <td className="py-4 text-slate-600">{lead.nextStep}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
