import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { ClientGrid } from "@/components/clients/client-grid";
import { PageShell } from "@/components/layout/page-shell";
import { getClients } from "@/lib/data/company";

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <PageShell
      eyebrow="Clients"
      title="Client relationships and retention signals"
      description="See account health, value, and context at a glance so service quality stays proactive."
      action={<OpenQuickAddButton entity="client" label="New client" />}
    >
      <ClientGrid clients={clients} />
    </PageShell>
  );
}
