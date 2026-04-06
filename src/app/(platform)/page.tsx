import { ArrowRight } from "lucide-react";

import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { SchemaStatusCard } from "@/components/common/schema-status-card";
import { LiveSnapshot } from "@/components/dashboard/live-snapshot";
import { MorningReviewButton } from "@/components/dashboard/morning-review-button";
import { MetricCard } from "@/components/common/metric-card";
import { StatusBadge } from "@/components/common/status-badge";
import { PageShell } from "@/components/layout/page-shell";
import { CopilotConsole } from "@/components/copilot/copilot-console";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardSnapshot } from "@/lib/data/company";
import { formatCompactNumber, formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default async function DashboardPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <PageShell
      eyebrow="Founder workspace"
      title="Everything important, in one place."
      description="Stay on top of leads, delivery, publishing, automation leverage, and the highest-probability SaaS opportunities without bouncing across tools."
      action={<MorningReviewButton />}
    >
      <SchemaStatusCard />
      <Card className="overflow-hidden bg-slate-950 text-white">
        <CardContent className="glass-grid relative grid gap-6 px-5 py-6 sm:px-6 sm:py-7 xl:grid-cols-[1.35fr_0.85fr]">
          <div className="space-y-3.5">
            <Badge variant="info" className="w-fit bg-white/10 text-sky-100 ring-white/10">
              Daily control center
            </Badge>
            <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-[2rem]">
              {snapshot.dailyFocus.headline}
            </h2>
            <p className="max-w-2xl text-sm leading-6 text-slate-300">
              {snapshot.founderProfile.focus}
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-2 xl:grid-cols-3">
              {snapshot.dailyFocus.bigThree.map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] border border-white/10 bg-white/6 p-4 text-sm leading-6 text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 sm:p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Watchouts</p>
            <div className="mt-4 space-y-3">
              {snapshot.dailyFocus.blockers.map((blocker) => (
                <div key={blocker} className="rounded-[18px] bg-white/6 p-4 text-sm text-slate-200">
                  {blocker}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Pipeline value"
          value={formatCurrency(snapshot.metrics.pipelineValue)}
          detail="Qualified + proposal deals"
          tone="info"
        />
        <MetricCard
          label="Active clients"
          value={String(snapshot.metrics.activeClients)}
          detail="Healthy founder capacity"
          tone="success"
        />
        <MetricCard
          label="Active projects"
          value={String(snapshot.metrics.activeProjects)}
          detail={`${snapshot.metrics.overdueTasks} overdue tasks`}
          tone="warning"
        />
        <MetricCard
          label="Knowledge + templates"
          value={formatCompactNumber(
            snapshot.knowledgeDocuments.length + snapshot.automationTemplates.length,
          )}
          detail="Reusable leverage assets"
          tone="muted"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Pipeline and next action</CardTitle>
            <CardDescription>
              The highest-signal revenue opportunities should feel impossible to miss.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {snapshot.leads.map((lead) => (
              <div
                key={lead.id}
                className="flex flex-col gap-3 rounded-[22px] border border-slate-200 bg-slate-50/90 p-4 sm:p-5 md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-semibold text-slate-950">{lead.company}</h3>
                    <StatusBadge value={lead.status} />
                  </div>
                  <p className="text-sm text-slate-500">{lead.painPoint}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Next: {lead.nextStep}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-lg font-semibold text-slate-950">
                    {formatCurrency(lead.estimatedValue)}
                  </p>
                  <p className="text-sm text-slate-500">Score {lead.score}/100</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <LiveSnapshot />
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
        <Card>
          <CardHeader>
            <CardTitle>Delivery focus</CardTitle>
            <CardDescription>
              Keep the week stable by turning project state into obvious next work.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {snapshot.projects.map((project) => (
              <div key={project.id} className="rounded-[22px] border border-slate-200 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-950">{project.name}</p>
                    <p className="text-sm text-slate-500">{project.summary}</p>
                  </div>
                  <StatusBadge value={project.status} />
                </div>
                <div className="mt-4 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-slate-950"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                  <span>{project.progress}% complete</span>
                  <span>Due {project.dueDate}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <CopilotConsole />
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>Content and opportunity momentum</CardTitle>
            <CardDescription>
              Turn audience insight and client friction into publishing consistency and product direction.
            </CardDescription>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/analytics">
              Review analytics
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3">
            {snapshot.contentIdeas.map((idea) => (
              <div key={idea.id} className="rounded-[20px] bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-950">{idea.title}</p>
                  <StatusBadge value={idea.status} />
                </div>
                <p className="mt-2 text-sm text-slate-500">{idea.hook}</p>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {snapshot.saasIdeas.map((idea) => (
              <div key={idea.id} className="rounded-[20px] bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-950">{idea.title}</p>
                  <StatusBadge value={idea.stage} />
                </div>
                <p className="mt-2 text-sm text-slate-500">{idea.problem}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                  Confidence {idea.confidence}% / urgency {idea.urgency}%
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="flex flex-wrap gap-3">
        <OpenQuickAddButton entity="lead" label="Add lead" />
        <OpenQuickAddButton entity="project" label="Add project" variant="secondary" />
        <OpenQuickAddButton entity="content" label="Save content idea" variant="secondary" />
      </div>
    </PageShell>
  );
}
