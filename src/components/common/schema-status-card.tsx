import Link from "next/link";
import { AlertTriangle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getWorkspaceContext } from "@/lib/workspace";

export async function SchemaStatusCard() {
  const workspace = await getWorkspaceContext();

  if (workspace.reason !== "schema_missing") {
    return null;
  }

  return (
    <Card className="border-amber-200 bg-amber-50/70">
      <CardContent className="flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-3">
          <div className="rounded-2xl bg-amber-100 p-2 text-amber-700">
            <AlertTriangle className="size-5" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <p className="font-semibold text-slate-950">Database schema still needs to be applied</p>
              <Badge variant="warning">blocking live CRUD</Badge>
            </div>
            <p className="max-w-3xl text-sm leading-6 text-slate-600">
              The app is wired for real inserts and reads, but the Supabase project does not have the workspace tables yet.
              Apply the SQL migration, then every create action in the app will persist normally.
            </p>
          </div>
        </div>
        <Link
          href="/settings"
          className="inline-flex h-10 items-center justify-center rounded-full bg-slate-950 px-4 text-sm font-medium text-white"
        >
          Open setup status
        </Link>
      </CardContent>
    </Card>
  );
}
