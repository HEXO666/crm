import { ContentGeneratorForm } from "@/components/forms/content-generator-form";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { StatusBadge } from "@/components/common/status-badge";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getContentIdeas } from "@/lib/data/company";

export default async function ContentPage() {
  const contentIdeas = await getContentIdeas();

  return (
    <PageShell
      eyebrow="Content"
      title="Social planning and post generation"
      description="Balance platform consistency with strong angles so content compounds authority instead of becoming overhead."
      action={<OpenQuickAddButton entity="content" label="New content idea" />}
    >
      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <CardHeader>
            <CardTitle>Publishing queue</CardTitle>
            <CardDescription>
              Move ideas from backlog to published with one clean status model.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {contentIdeas.map((idea) => (
              <div key={idea.id} className="rounded-[28px] border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-950">{idea.title}</p>
                    <p className="text-sm text-slate-500">
                      {idea.pillar} · {idea.format}
                    </p>
                  </div>
                  <StatusBadge value={idea.status} />
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{idea.hook}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                  CTA: {idea.cta}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
        <ContentGeneratorForm />
      </div>
    </PageShell>
  );
}
