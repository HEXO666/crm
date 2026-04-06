import { ContentQueue } from "@/components/content/content-queue";
import { ContentGeneratorForm } from "@/components/forms/content-generator-form";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";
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
      <div className="grid gap-4 xl:grid-cols-[1fr_0.92fr]">
        <ContentQueue contentIdeas={contentIdeas} />
        <ContentGeneratorForm />
      </div>
    </PageShell>
  );
}
