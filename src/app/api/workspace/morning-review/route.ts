import { NextResponse } from "next/server";

import { getDashboardSnapshot } from "@/lib/data/company";
import { getWorkspaceContext } from "@/lib/workspace";

export async function POST() {
  const snapshot = await getDashboardSnapshot();
  const workspace = await getWorkspaceContext();

  const summary = [
    `Pipeline value: ${snapshot.metrics.pipelineValue}.`,
    `Active projects: ${snapshot.metrics.activeProjects}.`,
    `Overdue tasks: ${snapshot.metrics.overdueTasks}.`,
    `Top focus: ${snapshot.dailyFocus.bigThree.join(" | ")}.`,
  ].join(" ");

  if (workspace.context) {
    await workspace.context.supabase.from("daily_focus").upsert(
      {
        workspace_id: workspace.context.workspaceId,
        focus_date: new Date().toISOString().slice(0, 10),
        big_three: snapshot.dailyFocus.bigThree,
        blockers: snapshot.dailyFocus.blockers,
        notes: snapshot.dailyFocus.headline,
      },
      {
        onConflict: "workspace_id,focus_date",
        ignoreDuplicates: false,
      },
    );
  }

  return NextResponse.json({
    ok: true,
    summary,
  });
}
