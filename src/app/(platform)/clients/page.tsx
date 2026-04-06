import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { StatusBadge } from "@/components/common/status-badge";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getClients } from "@/lib/data/company";
import { formatCurrency } from "@/lib/utils";

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <PageShell
      eyebrow="Clients"
      title="Client relationships and retention signals"
      description="See account health, value, and context at a glance so service quality stays proactive."
      action={<OpenQuickAddButton entity="client" label="New client" />}
    >
      {clients.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-lg font-semibold text-slate-950">No clients yet</p>
              <p className="mt-2 text-sm text-slate-500">
                This workspace now shows only your real client records. Use `New client` to add your first one.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {clients.map((client) => (
            <Card key={client.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle>{client.name}</CardTitle>
                  <StatusBadge value={client.health} />
                </div>
                <CardDescription>{client.industry}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[22px] bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Monthly</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">
                      {formatCurrency(client.monthlyValue)}
                    </p>
                  </div>
                  <div className="rounded-[22px] bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Projects</p>
                    <p className="mt-2 text-lg font-semibold text-slate-950">{client.activeProjects}</p>
                  </div>
                </div>
                <p className="text-sm leading-7 text-slate-500">{client.summary}</p>
                <div className="rounded-[22px] border border-slate-200 p-4 text-sm text-slate-600">
                  <p className="font-medium text-slate-900">{client.primaryContact}</p>
                  <p className="mt-1">Retained since {client.retainedSince}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageShell>
  );
}
