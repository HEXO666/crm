"use client";

import { useState } from "react";

import { RecordActions } from "@/components/records/record-actions";
import { StatusBadge } from "@/components/common/status-badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Project } from "@/types/domain";

export function ProjectList({ projects: initialProjects }: { projects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects);

  if (projects.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-lg font-semibold text-slate-950">No projects yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Create a project to track delivery, progress, and due dates in one place.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {projects.map((project) => (
        <Card key={project.id}>
          <CardHeader className="gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle>{project.name}</CardTitle>
                <StatusBadge value={project.status} />
              </div>
              <CardDescription>{project.summary}</CardDescription>
            </div>
            <RecordActions
              entity="project"
              record={project}
              onUpdated={(updated) =>
                setProjects((current) =>
                  current.map((item) => (item.id === project.id ? (updated as Project) : item)),
                )
              }
              onDeleted={(id) =>
                setProjects((current) => current.filter((item) => item.id !== id))
              }
            />
          </CardHeader>
          <CardContent>
            <div className="h-2 rounded-full bg-slate-100">
              <div
                className="h-2 rounded-full bg-slate-950"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
              <span>{project.progress}% complete</span>
              <span>Priority {project.priority}</span>
              <span>Due {project.dueDate}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
