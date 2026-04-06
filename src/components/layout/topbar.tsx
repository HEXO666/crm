"use client";

import { Menu, Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUiStore } from "@/store/ui-store";

export function Topbar() {
  const setCommandOpen = useUiStore((state) => state.setCommandOpen);
  const setMobileNavOpen = useUiStore((state) => state.setMobileNavOpen);
  const openQuickAdd = useUiStore((state) => state.openQuickAdd);

  return (
    <div className="sticky top-0 z-30 flex flex-col gap-3 border-b border-white/60 bg-[rgba(247,248,252,0.84)] py-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Button
          variant="secondary"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileNavOpen(true)}
        >
          <Menu className="size-4" />
        </Button>
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="group flex min-w-0 w-full items-center gap-3 rounded-full border border-white/60 bg-white/85 px-4 py-2.5 text-left shadow-sm outline-none transition hover:bg-white lg:max-w-2xl"
        >
          <Search className="size-4 text-slate-400" />
          <span className="truncate text-sm text-slate-400">
            Search clients, workflows, ideas, or ask the copilot...
          </span>
          <span className="ml-auto hidden rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 md:block">
            Cmd + K
          </span>
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="hidden w-52 xl:block">
          <Input placeholder="Quick filter today's work" />
        </div>
        <Button variant="default" onClick={() => openQuickAdd("lead")} className="shrink-0">
          <Plus className="size-4" />
          Quick add
        </Button>
      </div>
    </div>
  );
}
