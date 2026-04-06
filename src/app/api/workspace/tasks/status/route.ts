import { NextResponse } from "next/server";
import { z } from "zod";

import { getWorkspaceContext } from "@/lib/workspace";

const schema = z.object({
  taskId: z.string().min(1),
  status: z.enum(["todo", "in_progress", "review", "done"]),
});

export async function PATCH(request: Request) {
  const workspace = await getWorkspaceContext();

  if (workspace.reason === "not_authenticated") {
    return NextResponse.json(
      { error: "You need to sign in before updating tasks." },
      { status: 401 },
    );
  }

  if (workspace.reason === "schema_missing" || !workspace.context) {
    return NextResponse.json(
      {
        error:
          workspace.errorMessage ??
          "Supabase schema is not available yet. Apply the SQL migration first.",
      },
      { status: 503 },
    );
  }

  const body = schema.parse(await request.json());

  const { error } = await workspace.context.supabase
    .from("tasks")
    .update({
      status: body.status,
      completed_at: body.status === "done" ? new Date().toISOString() : null,
    })
    .eq("id", body.taskId)
    .eq("workspace_id", workspace.context.workspaceId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
