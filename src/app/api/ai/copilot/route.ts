import { NextResponse } from "next/server";
import { z } from "zod";

import { runCopilot } from "@/lib/ai/orchestrator";

const schema = z.object({
  message: z.string().min(3),
});

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const result = await runCopilot(body.message);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        answer:
          error instanceof Error ? error.message : "Unexpected copilot error",
        source: "error",
      },
      { status: 500 },
    );
  }
}
