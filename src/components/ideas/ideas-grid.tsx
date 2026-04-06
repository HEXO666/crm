"use client";

import { useState } from "react";

import { RecordActions } from "@/components/records/record-actions";
import { StatusBadge } from "@/components/common/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SaasIdea } from "@/types/domain";

export function IdeasGrid({ ideas: initialIdeas }: { ideas: SaasIdea[] }) {
  const [ideas, setIdeas] = useState(initialIdeas);

  if (ideas.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-lg font-semibold text-slate-950">No SaaS ideas yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Capture recurring client pain before it disappears into delivery work.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {ideas.map((idea) => (
        <Card key={idea.id}>
          <CardHeader className="gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <CardTitle>{idea.title}</CardTitle>
                <CardDescription>{idea.audience}</CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                <StatusBadge value={idea.stage} />
                <RecordActions
                  entity="idea"
                  record={idea}
                  onUpdated={(updated) =>
                    setIdeas((current) =>
                      current.map((item) => (item.id === idea.id ? (updated as SaasIdea) : item)),
                    )
                  }
                  onDeleted={(id) =>
                    setIdeas((current) => current.filter((item) => item.id !== id))
                  }
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-6 text-slate-500">{idea.problem}</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[18px] bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Confidence</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">{idea.confidence}%</p>
              </div>
              <div className="rounded-[18px] bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Urgency</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">{idea.urgency}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
