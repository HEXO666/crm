import { searchCompanyData } from "@/lib/data/company";

export interface ToolCall {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string;
  };
}

export const deepSeekTools = [
  {
    type: "function",
    function: {
      name: "search_company_memory",
      description:
        "Search internal company memory for leads, clients, projects, automations, knowledge, or SaaS ideas.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "The user intent or internal search phrase.",
          },
        },
        required: ["query"],
      },
    },
  },
];

export async function executeToolCall(toolCall: ToolCall) {
  const args = JSON.parse(toolCall.function.arguments) as { query?: string };

  switch (toolCall.function.name) {
    case "search_company_memory":
      return {
        tool_call_id: toolCall.id,
        name: toolCall.function.name,
        content: JSON.stringify(await searchCompanyData(args.query ?? "")),
      };
    default:
      return {
        tool_call_id: toolCall.id,
        name: toolCall.function.name,
        content: JSON.stringify({ error: "Unknown tool" }),
      };
  }
}
