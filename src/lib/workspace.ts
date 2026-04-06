import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export interface WorkspaceContext {
  workspaceId: string;
  userId: string;
  supabase: NonNullable<Awaited<ReturnType<typeof getSupabaseServerClient>>>;
}

export interface WorkspaceContextResult {
  context: WorkspaceContext | null;
  reason: "not_configured" | "not_authenticated" | "schema_missing" | "ok";
  errorMessage?: string;
}

function createWorkspaceSlug(email: string) {
  return (
    email
      .split("@")[0]
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "workspace"
  );
}

async function bootstrapWorkspaceForUser(args: {
  userId: string;
  email: string;
  fullName: string;
}) {
  const admin = getSupabaseAdminClient();
  if (!admin) {
    return null;
  }

  const profilePayload = {
    id: args.userId,
    full_name: args.fullName,
    role: "founder",
  };

  await admin.from("profiles").upsert(profilePayload, {
    onConflict: "id",
  });

  const workspaceSlug = `${createWorkspaceSlug(args.email)}-${args.userId.slice(0, 8)}`;

  const { data: workspace } = await admin
    .from("workspaces")
    .insert({
      name: `${args.fullName}'s Workspace`,
      slug: workspaceSlug,
      owner_id: args.userId,
    })
    .select("id")
    .single();

  if (!workspace?.id) {
    return null;
  }

  await admin.from("workspace_members").upsert(
    {
      workspace_id: workspace.id,
      user_id: args.userId,
      role: "owner",
    },
    {
      onConflict: "workspace_id,user_id",
    },
  );

  return workspace.id;
}

export async function getWorkspaceContext(): Promise<WorkspaceContextResult> {
  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return { context: null, reason: "not_configured" };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { context: null, reason: "not_authenticated" };
  }

  const membershipQuery = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (membershipQuery.error) {
    if (membershipQuery.error.code === "PGRST205") {
      return {
        context: null,
        reason: "schema_missing",
        errorMessage: "Supabase schema is not applied to this project yet.",
      };
    }

    return {
      context: null,
      reason: "schema_missing",
      errorMessage: membershipQuery.error.message,
    };
  }

  let workspaceId = membershipQuery.data?.workspace_id ?? null;

  if (!workspaceId) {
    workspaceId = await bootstrapWorkspaceForUser({
      userId: user.id,
      email: user.email ?? `${user.id}@local`,
      fullName:
        (user.user_metadata?.full_name as string | undefined) ??
        user.email?.split("@")[0] ??
        "Founder",
    });
  }

  if (!workspaceId) {
    return {
      context: null,
      reason: "schema_missing",
      errorMessage: "Workspace bootstrap failed. Check the Supabase schema and policies.",
    };
  }

  return {
    reason: "ok",
    context: {
      workspaceId,
      userId: user.id,
      supabase,
    },
  };
}
