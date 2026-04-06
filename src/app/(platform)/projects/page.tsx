import { getProjects, getTasks } from "@/lib/data/company";
import { OpenQuickAddButton } from "@/components/common/open-quick-add-button";
import { PageShell } from "@/components/layout/page-shell";
import { ProjectList } from "@/components/projects/project-list";
import { TaskBoard } from "@/components/projects/task-board";

export default async function ProjectsPage() {
  const [projects, tasks] = await Promise.all([getProjects(), getTasks()]);

  return (
    <PageShell
      eyebrow="Projects"
      title="Delivery flow and task movement"
      description="Projects stay easy to scan when status, priority, and blockers live in one operational lane."
      action={<OpenQuickAddButton entity="project" label="New project" />}
    >
      <ProjectList projects={projects} />

      <TaskBoard tasks={tasks} />
    </PageShell>
  );
}
