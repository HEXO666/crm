"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { type QuickAddEntity, useUiStore } from "@/store/ui-store";

export function OpenQuickAddButton({
  entity,
  label,
  variant = "default",
}: {
  entity: QuickAddEntity;
  label: string;
  variant?: "default" | "secondary" | "ghost" | "outline";
}) {
  const openQuickAdd = useUiStore((state) => state.openQuickAdd);

  return (
    <Button variant={variant} onClick={() => openQuickAdd(entity)}>
      <Plus className="size-4" />
      {label}
    </Button>
  );
}
