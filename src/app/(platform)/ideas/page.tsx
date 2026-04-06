import { getSaasIdeas } from "@/lib/data/company";
import { IdeasGrid } from "@/components/ideas/ideas-grid";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";

export default async function IdeasPage() {
  const saasIdeas = await getSaasIdeas();

  return (
    <PageShell
      eyebrow="SaaS ideas"
      title="Product opportunities from repeated pain"
      description="Capture patterns from service work before they disappear into chat history or vague notes."
      action={<OpenQuickAddButton entity="idea" label="New SaaS idea" />}
    >
      <IdeasGrid ideas={saasIdeas} />
    </PageShell>
  );
}
