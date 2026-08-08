export const productionStages = [
  "writing",
  "arrangement",
  "recording",
  "editing",
  "mixing",
  "mastering",
] as const;

export type ProductionStage = (typeof productionStages)[number];

export interface ProductionRequest {
  projectName: string;
  objective: string;
  stage: ProductionStage;
  genre: string;
  constraints: string;
  sourceNotes?: string;
}

export interface BriefSource {
  label: string;
  note: string;
}

export interface ProductionBrief {
  title: string;
  summary: string;
  priorities: string[];
  steps: string[];
  risks: string[];
  questions: string[];
  sources: BriefSource[];
  status: "draft";
}

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Record<string, string> };
