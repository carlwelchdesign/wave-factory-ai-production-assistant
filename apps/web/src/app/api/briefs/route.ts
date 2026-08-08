import OpenAI from "openai";

import {
  buildProductionInput,
  isProductionBrief,
  productionBriefSchema,
  systemInstructions,
  validateProductionRequest,
} from "@wave-factory/core";
import { loadLocalServerEnvironment } from "../../../server/environment";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;

export async function POST(request: Request) {
  loadLocalServerEnvironment();

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json({ error: "This brief is too large to process." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Submit a valid JSON request." }, { status: 400 });
  }

  const validation = validateProductionRequest(body);
  if (!validation.ok) {
    return Response.json(
      { error: "Review the highlighted fields.", fields: validation.errors },
      { status: 400 },
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "The assistant is not configured. Add an OpenAI API key and try again." },
      { status: 503 },
    );
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL ?? "gpt-5.5",
      instructions: systemInstructions,
      input: buildProductionInput(validation.value),
      text: {
        verbosity: "low",
        format: {
          type: "json_schema",
          name: "production_brief",
          strict: true,
          schema: productionBriefSchema,
        },
      },
    });

    const brief: unknown = JSON.parse(response.output_text);
    if (!isProductionBrief(brief)) {
      return Response.json(
        { error: "The assistant returned an incomplete brief. Try again." },
        { status: 502 },
      );
    }

    return Response.json({ brief });
  } catch (error) {
    const requestId = error instanceof OpenAI.APIError ? error.requestID : undefined;
    console.error("Production brief request failed", {
      status: error instanceof OpenAI.APIError ? error.status : undefined,
      requestId,
    });
    return Response.json(
      { error: "The assistant could not generate a brief. Try again shortly." },
      { status: 502 },
    );
  }
}
