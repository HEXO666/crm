import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  detail,
  tone = "muted",
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "muted" | "success" | "warning" | "info";
}) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col justify-between gap-5 pt-5 sm:pt-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">{label}</p>
          <ArrowUpRight className="size-4 text-slate-400" />
        </div>
        <div className="space-y-2.5">
          <p className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{value}</p>
          <Badge variant={tone}>{detail}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
