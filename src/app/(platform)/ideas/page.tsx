import { getSaasIdeas } from "@/lib/data/company";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";
import { StatusBadge } from "@/components/common/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function IdeasPage() {
  const saasIdeas = await getSaasIdeas();

  return (
    <PageShell
      eyebrow="SaaS ideas"
      title="Product opportunities from repeated pain"
      description="Capture patterns from service work before they disappear into chat history or vague notes."
      action={<OpenQuickAddButton entity="idea" label="New SaaS idea" />}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {saasIdeas.map((idea) => (
          <Card key={idea.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{idea.title}</CardTitle>
                <StatusBadge value={idea.stage} />
              </div>
              <CardDescription>{idea.audience}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-7 text-slate-500">{idea.problem}</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[24px] bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Confidence</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">{idea.confidence}%</p>
                </div>
                <div className="rounded-[24px] bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Urgency</p>
                  <p className="mt-2 text-lg font-semibold text-slate-950">{idea.urgency}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
