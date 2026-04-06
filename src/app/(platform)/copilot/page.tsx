import { CopilotConsole } from "@/components/copilot/copilot-console";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const starterPrompts = [
  "Summarize the biggest delivery risks this week.",
  "Turn repeated client pain into three SaaS ideas ranked by urgency.",
  "Give me today's best follow-up order for open leads.",
  "Draft a LinkedIn post angle based on lead recovery automation.",
];

export default function CopilotPage() {
  return (
    <PageShell
      eyebrow="Copilot"
      title="AI assistance with internal company context"
      description="DeepSeek runs behind a secure server route and can call internal tools for search and summarization."
    >
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <CopilotConsole />
        <Card>
          <CardHeader>
            <CardTitle>Prompt starters</CardTitle>
            <CardDescription>
              Use these as fast launch points for planning, writing, or prioritization.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {starterPrompts.map((prompt) => (
              <div key={prompt} className="rounded-[24px] bg-slate-50 p-4">
                <p className="text-sm leading-7 text-slate-700">{prompt}</p>
              </div>
            ))}
            <div className="rounded-[24px] border border-slate-200 p-4">
              <p className="text-sm font-medium text-slate-900">Current toolset</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="info">company search</Badge>
                <Badge variant="muted">knowledge recall</Badge>
                <Badge variant="muted">lead summary</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageShell>
  );
}
