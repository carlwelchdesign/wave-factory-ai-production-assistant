import {
  productionStages,
  type ProductionBrief,
  type ProductionRequest,
  type ValidationResult,
} from "./types";

const limits = {
  projectName: 120,
  objective: 1_500,
  genre: 120,
  constraints: 1_500,
  sourceNotes: 8_000,
} as const;

function readText(
  input: Record<string, unknown>,
  field: keyof typeof limits,
  errors: Record<string, string>,
  required = true,
): string {
  const value = input[field];

  if (typeof value !== "string") {
    if (required) errors[field] = "Enter a value.";
    return "";
  }

  const normalized = value.trim();
  if (required && normalized.length === 0) {
    errors[field] = "Enter a value.";
  } else if (normalized.length > limits[field]) {
    errors[field] = `Keep this under ${limits[field].toLocaleString()} characters.`;
  }

  return normalized;
}

export function validateProductionRequest(
  input: unknown,
): ValidationResult<ProductionRequest> {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: { form: "Submit a valid production brief." } };
  }

  const record = input as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const projectName = readText(record, "projectName", errors);
  const objective = readText(record, "objective", errors);
  const genre = readText(record, "genre", errors);
  const constraints = readText(record, "constraints", errors);
  const sourceNotes = readText(record, "sourceNotes", errors, false);
  const stage = record.stage;

  if (
    typeof stage !== "string" ||
    !productionStages.includes(stage as ProductionRequest["stage"])
  ) {
    errors.stage = "Choose a valid production stage.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      projectName,
      objective,
      genre,
      constraints,
      sourceNotes: sourceNotes || undefined,
      stage: stage as ProductionRequest["stage"],
    },
  };
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === "string" && item.trim().length > 0)
  );
}

export function isProductionBrief(value: unknown): value is ProductionBrief {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;

  const brief = value as Record<string, unknown>;
  return (
    typeof brief.title === "string" &&
    typeof brief.summary === "string" &&
    isStringArray(brief.priorities) &&
    isStringArray(brief.steps) &&
    Array.isArray(brief.risks) &&
    brief.risks.every((item) => typeof item === "string") &&
    Array.isArray(brief.questions) &&
    brief.questions.every((item) => typeof item === "string") &&
    Array.isArray(brief.sources) &&
    brief.sources.every(
      (source) =>
        source &&
        typeof source === "object" &&
        typeof (source as Record<string, unknown>).label === "string" &&
        typeof (source as Record<string, unknown>).note === "string",
    ) &&
    brief.status === "draft"
  );
}
