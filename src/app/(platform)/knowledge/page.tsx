import { getKnowledgeDocuments } from "@/lib/data/company";
import { KnowledgeGrid } from "@/components/knowledge/knowledge-grid";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";

export default async function KnowledgePage() {
  const knowledgeDocuments = await getKnowledgeDocuments();

  return (
    <PageShell
      eyebrow="Knowledge"
      title="Internal search and reusable playbooks"
      description="Store the systems you do not want to rediscover every time a project or client scenario repeats."
      action={<OpenQuickAddButton entity="knowledge" label="New document" />}
    >
      <KnowledgeGrid knowledgeDocuments={knowledgeDocuments} />
    </PageShell>
  );
}
