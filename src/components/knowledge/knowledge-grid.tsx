"use client";

import { useState } from "react";

import { RecordActions } from "@/components/records/record-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { KnowledgeDocument } from "@/types/domain";

export function KnowledgeGrid({
  knowledgeDocuments: initialKnowledgeDocuments,
}: {
  knowledgeDocuments: KnowledgeDocument[];
}) {
  const [knowledgeDocuments, setKnowledgeDocuments] = useState(initialKnowledgeDocuments);

  if (knowledgeDocuments.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-lg font-semibold text-slate-950">No knowledge documents yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Save reusable playbooks, discovery notes, and operating procedures here.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {knowledgeDocuments.map((document) => (
        <Card key={document.id}>
          <CardHeader className="gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <CardTitle>{document.title}</CardTitle>
                <CardDescription>
                  {document.category} · updated {document.updatedAt}
                </CardDescription>
              </div>
              <RecordActions
                entity="knowledge"
                record={document}
                onUpdated={(updated) =>
                  setKnowledgeDocuments((current) =>
                    current.map((item) =>
                      item.id === document.id ? (updated as KnowledgeDocument) : item,
                    ),
                  )
                }
                onDeleted={(id) =>
                  setKnowledgeDocuments((current) =>
                    current.filter((item) => item.id !== id),
                  )
                }
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-6 text-slate-500">{document.summary}</p>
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
  );
}
