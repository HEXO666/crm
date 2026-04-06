import { env, isDeepSeekConfigured } from "@/lib/env";
import { executeToolCall, type ToolCall, deepSeekTools } from "@/lib/ai/tools";
import { searchCompanyData } from "@/lib/data/company";

interface CopilotResponse {
  answer: string;
  source: "deepseek" | "fallback";
}

const endpoint = `${env.DEEPSEEK_BASE_URL.replace(/\/$/, "")}/chat/completions`;
const maxToolRounds = 4;

function parseDsmlToolCalls(content: string | null | undefined): ToolCall[] {
  if (!content?.includes("<｜DSML｜invoke")) {
    return [];
  }

  const invokeRegex =
    /<｜DSML｜invoke name="([^"]+)">([\s\S]*?)<\/｜DSML｜invoke>/g;
  const paramRegex =
    /<｜DSML｜parameter name="([^"]+)" string="true">([\s\S]*?)<\/｜DSML｜parameter>/g;

  const toolCalls: ToolCall[] = [];

  for (const match of content.matchAll(invokeRegex)) {
    const [, name, body] = match;
    const args: Record<string, string> = {};

    for (const paramMatch of body.matchAll(paramRegex)) {
      const [, paramName, paramValue] = paramMatch;
      args[paramName] = paramValue.trim();
    }

    toolCalls.push({
      id: `dsml_${crypto.randomUUID()}`,
      type: "function",
      function: {
        name,
        arguments: JSON.stringify(args),
      },
    });
  }

  return toolCalls;
}

function systemPrompt() {
  return [
    "You are Hextech Copilot, an internal operations AI for a solo founder digital agency.",
    "Prioritize concise, action-oriented support.",
    "Use available tools when company context is relevant.",
    "If you recommend actions, make them operational and specific.",
  ].join(" ");
}

function summarizeToolResultsForFounder(
  toolResults: Array<{ name: string; content: string }>,
  message: string,
) {
  const searchResult = toolResults.find(
    (result) => result.name === "search_company_memory",
  );

  if (!searchResult) {
    return "The AI router is connected, but it did not return a final answer for this request.";
  }

  try {
    const parsed = JSON.parse(searchResult.content) as {
      leads?: Array<{ company: string }>;
      projects?: Array<{ name: string }>;
      knowledge?: Array<{ title: string }>;
      ideas?: Array<{ title: string }>;
      clients?: Array<{ name: string }>;
      templates?: Array<{ title: string }>;
    };

    const leads = parsed.leads ?? [];
    const projects = parsed.projects ?? [];
    const knowledge = parsed.knowledge ?? [];
    const ideas = parsed.ideas ?? [];
    const clients = parsed.clients ?? [];
    const templates = parsed.templates ?? [];

    return [
      "The AI router is connected, but it kept requesting more tool calls instead of finishing the answer.",
      `For your request "${message}", the latest internal search found ${leads.length} leads, ${clients.length} clients, ${projects.length} projects, ${knowledge.length} knowledge docs, ${ideas.length} SaaS ideas, and ${templates.length} automation templates.`,
      leads.length || projects.length || knowledge.length
        ? [
            leads.length
              ? `Relevant leads: ${leads.map((lead) => lead.company).join(", ")}.`
              : null,
            projects.length
              ? `Relevant projects: ${projects.map((project) => project.name).join(", ")}.`
              : null,
            knowledge.length
              ? `Relevant knowledge docs: ${knowledge.map((doc) => doc.title).join(", ")}.`
              : null,
          ]
            .filter(Boolean)
            .join(" ")
        : "The workspace memory for this query is still sparse, so the next useful step is to add or sync more real company data into Supabase.",
    ].join(" ");
  } catch {
    return "The AI router is connected, but it did not produce a stable final answer for this request yet.";
  }
}

async function requestCompletion(messages: unknown[]) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.DEEPSEEK_MODEL,
      temperature: 0.2,
      messages,
      tools: deepSeekTools,
      tool_choice: "auto",
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek request failed: ${errorText}`);
  }

  return response.json();
}

export async function runCopilot(message: string): Promise<CopilotResponse> {
  if (!isDeepSeekConfigured) {
    const search = await searchCompanyData(message);
    return {
      source: "fallback",
      answer: [
        "DeepSeek is not configured yet, so this is a local workspace fallback.",
        `Relevant leads: ${search.leads.map((lead) => lead.company).join(", ") || "none"}.`,
        `Relevant projects: ${search.projects.map((project) => project.name).join(", ") || "none"}.`,
        `Relevant knowledge docs: ${search.knowledge.map((doc) => doc.title).join(", ") || "none"}.`,
      ].join(" "),
    };
  }

  const messages: Array<Record<string, unknown>> = [
    { role: "system", content: systemPrompt() },
    { role: "user", content: message },
  ];

  let lastContent = "No response generated.";
  let lastToolResults: Array<{ tool_call_id: string; name: string; content: string }> = [];

  for (let round = 0; round < maxToolRounds; round += 1) {
    const completion = await requestCompletion(messages);
    const assistantMessage = completion.choices?.[0]?.message;
    const content = assistantMessage?.content ?? "";
    lastContent = content || lastContent;

    const nativeToolCalls = (assistantMessage?.tool_calls ?? []) as ToolCall[];
    const toolCalls =
      nativeToolCalls.length > 0 ? nativeToolCalls : parseDsmlToolCalls(content);

    if (!toolCalls.length) {
      return {
        source: "deepseek",
        answer: content || lastContent,
      };
    }

    const toolResults = await Promise.all(toolCalls.map(executeToolCall));
    lastToolResults = toolResults;

    if (nativeToolCalls.length > 0) {
      messages.push(assistantMessage);
      messages.push(
        ...toolResults.map((result) => ({
          role: "tool",
          tool_call_id: result.tool_call_id,
          name: result.name,
          content: result.content,
        })),
      );
      continue;
    }

    messages.push({
      role: "assistant",
      content: content || "Searching internal company memory.",
    });
    messages.push({
      role: "user",
      content: [
        "Tool results from the internal company memory search:",
        JSON.stringify(toolResults),
        "Now answer the founder directly using those results.",
        "Do not emit any function-call markup.",
        "If you still need more context, ask one short clarifying question.",
      ].join("\n\n"),
    });
  }

  return {
    source: "deepseek",
    answer:
      parseDsmlToolCalls(lastContent).length > 0
        ? summarizeToolResultsForFounder(lastToolResults, message)
        : lastContent,
  };
}
