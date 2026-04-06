"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  topic: z.string().min(4),
  audience: z.string().min(3),
  angle: z.string().min(8),
});

type ContentForm = z.infer<typeof schema>;

export function ContentGeneratorForm() {
  const router = useRouter();
  const [generatedBrief, setGeneratedBrief] = useState<string>("");

  const form = useForm<ContentForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      topic: "Lead recovery automation",
      audience: "Agency founders",
      angle: "Explain the revenue cost of fragmented inboxes",
    },
  });

  const generateMutation = useMutation({
    mutationFn: async (values: ContentForm) => {
      const response = await fetch("/api/ai/copilot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: [
            "Create a concise social media content brief for the founder.",
            `Topic: ${values.topic}`,
            `Audience: ${values.audience}`,
            `Angle: ${values.angle}`,
            "Return a hook, core argument, CTA, and best format.",
          ].join("\n"),
        }),
      });

      const json = (await response.json()) as { answer?: string };

      if (!response.ok) {
        throw new Error(json.answer ?? "Could not generate brief");
      }

      return json.answer ?? "";
    },
    onSuccess: (answer) => {
      setGeneratedBrief(answer);
      toast.success("AI brief generated");
    },
    onError: (error) => {
      toast.error("Brief generation failed", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (values: ContentForm) => {
      const response = await fetch("/api/workspace/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          entity: "content",
          payload: {
            title: values.topic,
            pillar: "AI generated",
            format: "Draft brief",
            hook: values.angle,
            cta: `Target audience: ${values.audience}`,
          },
        }),
      });

      const json = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(json.error ?? "Could not save content idea");
      }

      return json;
    },
    onSuccess: () => {
      toast.success("Content idea saved to workspace");
      router.refresh();
    },
    onError: (error) => {
      toast.error("Could not save content idea", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  const onSubmit = (formValues: ContentForm) => {
    generateMutation.mutate(formValues);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Post Brief</CardTitle>
        <CardDescription>
          Draft a structured creative brief before sending it into the copilot or a content workflow.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Topic</Label>
            <Input id="topic" {...form.register("topic")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="audience">Audience</Label>
            <Input id="audience" {...form.register("audience")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="angle">Angle</Label>
            <Textarea id="angle" className="min-h-24" {...form.register("angle")} />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              {generateMutation.isPending ? "Generating..." : "Build brief"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => saveMutation.mutate(form.getValues())}
              disabled={saveMutation.isPending}
            >
              {saveMutation.isPending ? "Saving..." : "Save as content idea"}
            </Button>
          </div>
        </form>
        {generatedBrief ? (
          <div className="mt-4 rounded-[24px] border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
            {generatedBrief}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
