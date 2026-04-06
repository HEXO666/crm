"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function ExportTemplateButton({
  title,
  workflowJson,
}: {
  title: string;
  workflowJson: Record<string, unknown> | null;
}) {
  const handleExport = () => {
    if (!workflowJson) {
      toast.error("No workflow JSON saved for this template yet.");
      return;
    }

    const blob = new Blob([JSON.stringify(workflowJson, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "n8n-template"}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <Button variant="outline" size="sm" onClick={handleExport}>
      <Download className="size-4" />
      Export
    </Button>
  );
}
