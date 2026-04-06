"use client";

import { useMutation } from "@tanstack/react-query";
import { LoaderCircle, Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface CopilotReply {
  answer: string;
  source: string;
}

export function CopilotConsole() {
  const [prompt, setPrompt] = useState(
    "What should I focus on today to improve delivery and close the hottest opportunities?",
  );

  const mutation = useMutation({
    mutationFn: async (input: string) => {
      const response = await fetch("/api/ai/copilot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      if (!response.ok) {
        throw new Error("Copilot request failed");
      }

      return (await response.json()) as CopilotReply;
    },
  });

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>AI Copilot</CardTitle>
        <CardDescription>
          Secure server-side DeepSeek orchestration with internal search tools.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} />
        <Button
          onClick={() => mutation.mutate(prompt)}
          disabled={mutation.isPending}
          className="w-full sm:w-auto"
        >
          {mutation.isPending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
          Ask copilot
        </Button>
        <div className="rounded-[28px] border border-slate-200 bg-slate-50/90 p-4">
          <p className="mb-2 text-xs uppercase tracking-[0.22em] text-slate-400">
            Response
          </p>
          <p className="text-sm leading-7 text-slate-700">
            {mutation.data?.answer ??
              "Ask for prioritization, summaries, next steps, content angles, or automation recommendations."}
          </p>
          {mutation.data?.source ? (
            <p className="mt-3 text-xs text-slate-400">Source: {mutation.data.source}</p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
