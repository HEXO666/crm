"use client";

import { useState } from "react";

import { RecordActions } from "@/components/records/record-actions";
import { StatusBadge } from "@/components/common/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ContentIdea } from "@/types/domain";

export function ContentQueue({ contentIdeas: initialContentIdeas }: { contentIdeas: ContentIdea[] }) {
  const [contentIdeas, setContentIdeas] = useState(initialContentIdeas);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Publishing queue</CardTitle>
        <CardDescription>
          Move ideas from backlog to published with one clean status model.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {contentIdeas.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
            <p className="text-base font-semibold text-slate-950">No content ideas yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Save a content idea or generate one with the AI brief form.
            </p>
          </div>
        ) : (
          contentIdeas.map((idea) => (
            <div key={idea.id} className="rounded-[22px] border border-slate-200 p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-950">{idea.title}</p>
                  <p className="text-sm text-slate-500">
                    {idea.pillar} · {idea.format}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <StatusBadge value={idea.status} />
                  <RecordActions
                    entity="content"
                    record={idea}
                    onUpdated={(updated) =>
                      setContentIdeas((current) =>
                        current.map((item) => (item.id === idea.id ? (updated as ContentIdea) : item)),
                      )
                    }
                    onDeleted={(id) =>
                      setContentIdeas((current) => current.filter((item) => item.id !== id))
                    }
                  />
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{idea.hook}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">CTA: {idea.cta}</p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
