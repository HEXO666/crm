"use client";

import { Menu, Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUiStore } from "@/store/ui-store";

export function Topbar() {
  const setCommandOpen = useUiStore((state) => state.setCommandOpen);
  const openQuickAdd = useUiStore((state) => state.openQuickAdd);

  return (
    <div className="sticky top-0 z-30 flex flex-col gap-4 border-b border-white/60 bg-[rgba(247,248,252,0.78)] py-5 backdrop-blur xl:flex-row xl:items-center xl:justify-between">
      <div className="flex flex-1 items-center gap-3">
        <Button
          variant="secondary"
          size="icon"
          className="xl:hidden"
          onClick={() => setCommandOpen(true)}
        >
          <Menu className="size-4" />
        </Button>
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="group flex w-full max-w-xl items-center gap-3 rounded-full border border-white/60 bg-white/85 px-4 py-3 text-left shadow-sm outline-none transition hover:bg-white"
        >
          <Search className="size-4 text-slate-400" />
          <span className="text-sm text-slate-400">
            Search clients, workflows, ideas, or ask the copilot...
          </span>
          <span className="ml-auto hidden rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 md:block">
            Cmd + K
          </span>
        </button>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden w-60 xl:block">
          <Input placeholder="Quick filter today's work" />
        </div>
        <Button variant="default" onClick={() => openQuickAdd("lead")}>
          <Plus className="size-4" />
          Quick add
        </Button>
      </div>
    </div>
  );
}
