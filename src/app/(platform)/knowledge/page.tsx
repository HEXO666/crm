import { getKnowledgeDocuments } from "@/lib/data/company";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function KnowledgePage() {
  const knowledgeDocuments = await getKnowledgeDocuments();

  return (
    <PageShell
      eyebrow="Knowledge"
      title="Internal search and reusable playbooks"
      description="Store the systems you do not want to rediscover every time a project or client scenario repeats."
      action={<OpenQuickAddButton entity="knowledge" label="New document" />}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {knowledgeDocuments.map((document) => (
          <Card key={document.id}>
            <CardHeader>
              <CardTitle>{document.title}</CardTitle>
              <CardDescription>
                {document.category} · updated {document.updatedAt}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-7 text-slate-500">{document.summary}</p>
              <div className="flex flex-wrap gap-2">
                {document.tags.map((tag) => (
                  <Badge key={tag} variant="muted">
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
