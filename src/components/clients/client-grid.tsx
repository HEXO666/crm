"use client";

import { useState } from "react";

import { RecordActions } from "@/components/records/record-actions";
import { StatusBadge } from "@/components/common/status-badge";
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";
import type { Client } from "@/types/domain";
import { formatCurrency } from "@/lib/utils";

export function ClientGrid({ clients: initialClients }: { clients: Client[] }) {
  const [clients, setClients] = useState(initialClients);

  if (clients.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-lg font-semibold text-slate-950">No clients yet</p>
            <p className="mt-2 text-sm text-slate-500">
              This workspace shows only your live client records. Use `New client` to add the first one.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {clients.map((client) => (
        <Card key={client.id}>
          <CardHeader className="gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <CardTitle>{client.name}</CardTitle>
                <CardDescription>{client.industry}</CardDescription>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-col sm:items-end">
                <StatusBadge value={client.health} />
                <RecordActions
                  entity="client"
                  record={client}
                  onUpdated={(updated) =>
                    setClients((current) =>
                      current.map((item) => (item.id === client.id ? (updated as Client) : item)),
                    )
                  }
                  onDeleted={(id) =>
                    setClients((current) => current.filter((item) => item.id !== id))
                  }
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[18px] bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Monthly</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">
                  {formatCurrency(client.monthlyValue)}
                </p>
              </div>
              <div className="rounded-[18px] bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Projects</p>
                <p className="mt-2 text-lg font-semibold text-slate-950">{client.activeProjects}</p>
              </div>
            </div>
            <p className="text-sm leading-6 text-slate-500">{client.summary}</p>
            <div className="rounded-[18px] border border-slate-200 p-4 text-sm text-slate-600">
              <p className="font-medium text-slate-900">{client.primaryContact}</p>
              <p className="mt-1">{client.email || "No contact email saved"}</p>
              <p className="mt-1">Retained since {client.retainedSince}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
