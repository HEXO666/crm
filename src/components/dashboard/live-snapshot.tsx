"use client";

import { useQuery } from "@tanstack/react-query";
import { Activity, CalendarClock, CircleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface SnapshotResponse {
  nextReviewDate: string;
  overdueTasks: number;
  scheduledPosts: number;
}

export function LiveSnapshot() {
  const query = useQuery({
    queryKey: ["dashboard-snapshot"],
    queryFn: async () => {
      const response = await fetch("/api/dashboard/snapshot");
      if (!response.ok) {
        throw new Error("Failed to fetch dashboard snapshot");
      }
      return (await response.json()) as SnapshotResponse;
    },
  });

  const data = query.data;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live snapshot</CardTitle>
        <CardDescription>
          This card is powered through a local API route and TanStack Query.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between rounded-[24px] bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <Activity className="size-4 text-sky-600" />
            <p className="text-sm text-slate-600">Scheduled posts</p>
          </div>
          <Badge variant="info">{data?.scheduledPosts ?? 0}</Badge>
        </div>
        <div className="flex items-center justify-between rounded-[24px] bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <CircleAlert className="size-4 text-amber-600" />
            <p className="text-sm text-slate-600">Overdue tasks</p>
          </div>
          <Badge variant="warning">{data?.overdueTasks ?? 0}</Badge>
        </div>
        <div className="flex items-center justify-between rounded-[24px] bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <CalendarClock className="size-4 text-slate-600" />
            <p className="text-sm text-slate-600">Next review date</p>
          </div>
          <Badge variant="muted">{data?.nextReviewDate ?? "Loading..."}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
