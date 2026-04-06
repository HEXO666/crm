"use client";

import { useState } from "react";

import { RecordActions } from "@/components/records/record-actions";
import { StatusBadge } from "@/components/common/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Lead } from "@/types/domain";
import { formatCurrency } from "@/lib/utils";

export function LeadsTable({ leads: initialLeads }: { leads: Lead[] }) {
  const [leads, setLeads] = useState(initialLeads);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Open pipeline</CardTitle>
        <CardDescription>
          Every lead has a current value hypothesis and a specific next touchpoint.
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-hidden">
        {leads.length === 0 ? (
          <div className="rounded-[20px] border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
            <p className="text-base font-semibold text-slate-950">No leads yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Add a lead to start tracking value, source, and the next sales move.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-slate-400">
                <tr>
                  <th className="pb-4 pr-4 font-medium">Company</th>
                  <th className="pb-4 pr-4 font-medium">Status</th>
                  <th className="pb-4 pr-4 font-medium">Source</th>
                  <th className="pb-4 pr-4 font-medium">Value</th>
                  <th className="pb-4 pr-4 font-medium">Next step</th>
                  <th className="pb-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-t border-slate-100 align-top">
                    <td className="py-4 pr-4">
                      <div>
                        <p className="font-medium text-slate-950">{lead.company}</p>
                        <p className="text-slate-500">{lead.contact}</p>
                      </div>
                    </td>
                    <td className="py-4 pr-4">
                      <StatusBadge value={lead.status} />
                    </td>
                    <td className="py-4 pr-4 text-slate-600">{lead.source}</td>
                    <td className="py-4 pr-4 text-slate-900">{formatCurrency(lead.estimatedValue)}</td>
                    <td className="py-4 pr-4 text-slate-600">{lead.nextStep}</td>
                    <td className="py-4 text-right">
                      <div className="flex justify-end">
                        <RecordActions
                          entity="lead"
                          record={lead}
                          onUpdated={(updated) =>
                            setLeads((current) =>
                              current.map((item) => (item.id === lead.id ? (updated as Lead) : item)),
                            )
                          }
                          onDeleted={(id) =>
                            setLeads((current) => current.filter((item) => item.id !== id))
                          }
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
