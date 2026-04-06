import { getProjects, getTasks } from "@/lib/data/company";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/common/status-badge";

const taskColumns = [
  { key: "todo", title: "To do" },
  { key: "in_progress", title: "In progress" },
  { key: "blocked", title: "Blocked" },
  { key: "done", title: "Done" },
] as const;

export default async function ProjectsPage() {
  const [projects, tasks] = await Promise.all([getProjects(), getTasks()]);

  return (
    <PageShell
      eyebrow="Projects"
      title="Delivery flow and task movement"
      description="Projects stay easy to scan when status, priority, and blockers live in one operational lane."
      action={<OpenQuickAddButton entity="project" label="New project" />}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{project.name}</CardTitle>
                <StatusBadge value={project.status} />
              </div>
              <CardDescription>{project.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-slate-950"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                <span>{project.progress}% complete</span>
                <span>Due {project.dueDate}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-4">
        {taskColumns.map((column) => (
          <Card key={column.key}>
            <CardHeader>
              <CardTitle>{column.title}</CardTitle>
              <CardDescription>
                {tasks.filter((task) => task.status === column.key).length} tasks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks
                .filter((task) => task.status === column.key)
                .map((task) => (
                  <div key={task.id} className="rounded-[24px] bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-slate-950">{task.title}</p>
                      <StatusBadge value={task.priority} />
                    </div>
                    <p className="mt-2 text-sm text-slate-500">
                      {task.owner} · due {task.dueAt}
                    </p>
                  </div>
                ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
