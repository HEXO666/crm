"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useSyncExternalStore } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AnalyticsOverview({
  data,
}: {
  data: { month: string; leads: number; won: number; revenue: number }[];
}) {
  const isClient = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Growth and conversion</CardTitle>
        <CardDescription>
          Track how top-of-funnel activity is translating into won revenue.
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[340px]">
        {isClient ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#64748b"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="leads" fill="#0f172a" radius={[14, 14, 0, 0]} />
              <Bar dataKey="won" fill="#38bdf8" radius={[14, 14, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-end gap-3">
            {data.map((item) => (
              <div key={item.month} className="flex flex-1 flex-col items-center gap-3">
                <div className="flex h-full w-full items-end gap-2">
                  <div
                    className="w-full rounded-t-2xl bg-slate-950/90"
                    style={{ height: `${item.leads * 5}px` }}
                  />
                  <div
                    className="w-full rounded-t-2xl bg-sky-400/80"
                    style={{ height: `${item.won * 18}px` }}
                  />
                </div>
                <p className="text-xs text-slate-400">{item.month}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
