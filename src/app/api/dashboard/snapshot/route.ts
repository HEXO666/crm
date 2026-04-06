import { NextResponse } from "next/server";

import { getDashboardSnapshot } from "@/lib/data/company";

export async function GET() {
  const snapshot = await getDashboardSnapshot();

  return NextResponse.json({
    nextReviewDate: snapshot.metrics.nextReviewDate,
    overdueTasks: snapshot.metrics.overdueTasks,
    scheduledPosts: snapshot.metrics.scheduledPosts,
  });
}
