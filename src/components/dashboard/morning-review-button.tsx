"use client";

import { useMutation } from "@tanstack/react-query";
import { Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function MorningReviewButton() {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/workspace/morning-review", {
        method: "POST",
      });

      const json = (await response.json()) as { ok?: boolean; summary?: string; error?: string };

      if (!response.ok) {
        throw new Error(json.error ?? "Morning review failed");
      }

      return json;
    },
    onSuccess: (data) => {
      toast.success("Morning review generated", {
        description: data.summary,
      });
      router.refresh();
    },
    onError: (error) => {
      toast.error("Could not run morning review", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  return (
    <Button variant="secondary" onClick={() => mutation.mutate()} disabled={mutation.isPending}>
      <Sparkles className="size-4" />
      {mutation.isPending ? "Running..." : "Run morning review"}
    </Button>
  );
}
