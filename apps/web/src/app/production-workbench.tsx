"use client";

import { useState, type FormEvent } from "react";

import {
  productionStages,
  type ProductionBrief,
  type ProductionRequest,
} from "@wave-factory/core/types";

type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string; fields?: Record<string, string> }
  | { status: "success"; brief: ProductionBrief };

const initialForm: ProductionRequest = {
  projectName: "",
  objective: "",
  stage: "arrangement",
  genre: "",
  constraints: "",
  sourceNotes: "",
};

function humanize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function ProductionWorkbench() {
  const [form, setForm] = useState(initialForm);
  const [requestState, setRequestState] = useState<RequestState>({ status: "idle" });

  const setField = <Field extends keyof ProductionRequest>(
    field: Field,
    value: ProductionRequest[Field],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequestState({ status: "loading" });

    try {
      const response = await fetch("/api/briefs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as {
        brief?: ProductionBrief;
        error?: string;
        fields?: Record<string, string>;
      };

      if (!response.ok || !payload.brief) {
        setRequestState({
          status: "error",
          message: payload.error ?? "The brief could not be generated. Try again.",
          fields: payload.fields,
        });
        return;
      }

      setRequestState({ status: "success", brief: payload.brief });
    } catch {
      setRequestState({
        status: "error",
        message: "The assistant is unreachable. Check your connection and try again.",
      });
    }
  }

  const isLoading = requestState.status === "loading";
  const fieldErrors = requestState.status === "error" ? requestState.fields : undefined;

  return (
    <section className="workbench" aria-labelledby="workbench-title">
      <div className="workbench-heading">
        <div>
          <span className="section-index">A / Working brief</span>
          <h2 id="workbench-title">What are you solving?</h2>
        </div>
        <p>
          Keep private transcripts and unreleased audio out of this form. Add only
          notes you have permission to use.
        </p>
      </div>

      <div className="workbench-grid">
        <form onSubmit={handleSubmit} className="brief-form" noValidate>
          <div className="field-row two-up">
            <label>
              <span>Project name</span>
              <input
                name="projectName"
                value={form.projectName}
                onChange={(event) => setField("projectName", event.target.value)}
                placeholder="e.g. Night Drive"
                maxLength={120}
                aria-invalid={Boolean(fieldErrors?.projectName)}
                aria-describedby={fieldErrors?.projectName ? "projectName-error" : undefined}
              />
              {fieldErrors?.projectName && (
                <small className="field-error" id="projectName-error">
                  {fieldErrors.projectName}
                </small>
              )}
            </label>
            <label>
              <span>Production stage</span>
              <select
                name="stage"
                value={form.stage}
                onChange={(event) =>
                  setField("stage", event.target.value as ProductionRequest["stage"])
                }
              >
                {productionStages.map((stage) => (
                  <option key={stage} value={stage}>
                    {humanize(stage)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <span>Genre or direction</span>
            <input
              name="genre"
              value={form.genre}
              onChange={(event) => setField("genre", event.target.value)}
              placeholder="Genre, references, or emotional direction"
              maxLength={120}
              aria-invalid={Boolean(fieldErrors?.genre)}
              aria-describedby={fieldErrors?.genre ? "genre-error" : undefined}
            />
            {fieldErrors?.genre && (
              <small className="field-error" id="genre-error">
                {fieldErrors.genre}
              </small>
            )}
          </label>

          <label>
            <span>Decision or objective</span>
            <textarea
              name="objective"
              value={form.objective}
              onChange={(event) => setField("objective", event.target.value)}
              placeholder="What feels unresolved, and what should change for the listener?"
              rows={4}
              maxLength={1500}
              aria-invalid={Boolean(fieldErrors?.objective)}
              aria-describedby={fieldErrors?.objective ? "objective-error" : undefined}
            />
            {fieldErrors?.objective && (
              <small className="field-error" id="objective-error">
                {fieldErrors.objective}
              </small>
            )}
          </label>

          <label>
            <span>Constraints</span>
            <textarea
              name="constraints"
              value={form.constraints}
              onChange={(event) => setField("constraints", event.target.value)}
              placeholder="What must stay? Time, talent, arrangement, equipment, or delivery limits."
              rows={3}
              maxLength={1500}
              aria-invalid={Boolean(fieldErrors?.constraints)}
              aria-describedby={fieldErrors?.constraints ? "constraints-error" : undefined}
            />
            {fieldErrors?.constraints && (
              <small className="field-error" id="constraints-error">
                {fieldErrors.constraints}
              </small>
            )}
          </label>

          <details>
            <summary>Optional source notes</summary>
            <label className="details-field">
              <span>Approved notes only</span>
              <textarea
                name="sourceNotes"
                value={form.sourceNotes}
                onChange={(event) => setField("sourceNotes", event.target.value)}
                placeholder="Paste concise notes you own or have permission to use."
                rows={5}
                maxLength={8000}
                aria-invalid={Boolean(fieldErrors?.sourceNotes)}
                aria-describedby={fieldErrors?.sourceNotes ? "sourceNotes-error" : "source-note-help"}
              />
              <small id="source-note-help">Raw transcripts and copyrighted corpus files are intentionally excluded.</small>
              {fieldErrors?.sourceNotes && (
                <small className="field-error" id="sourceNotes-error">
                  {fieldErrors.sourceNotes}
                </small>
              )}
            </label>
          </details>

          {requestState.status === "error" && (
            <div className="form-message error-message" role="alert">
              <strong>Brief not generated</strong>
              <span>{requestState.message}</span>
            </div>
          )}

          <div className="form-footer">
            <p>Your inputs are sent only when you generate a brief.</p>
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Building brief…" : "Generate working brief"}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </form>

        <aside className="output-panel" aria-live="polite" aria-busy={isLoading}>
          {requestState.status === "success" ? (
            <BriefResult brief={requestState.brief} />
          ) : isLoading ? (
            <LoadingState />
          ) : (
            <EmptyState />
          )}
        </aside>
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-orbit" aria-hidden="true">
        <span />
      </div>
      <span className="output-label">Draft output</span>
      <h3>Your working brief will appear here.</h3>
      <p>
        It will separate priorities, concrete steps, risks, open questions, and the
        source basis for each recommendation.
      </p>
      <ul>
        <li>Nothing is published automatically</li>
        <li>No raw audio or transcript storage</li>
        <li>Recommendations remain editable drafts</li>
      </ul>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="loading-state">
      <div className="meter" aria-hidden="true">
        <span />
      </div>
      <span className="output-label">Analyzing the decision</span>
      <h3>Building a reversible plan…</h3>
      <p>We’re organizing the objective, constraints, and evidence into a reviewable draft.</p>
    </div>
  );
}

function BriefResult({ brief }: { brief: ProductionBrief }) {
  return (
    <article className="brief-result">
      <div className="result-header">
        <span className="draft-badge">Draft / review required</span>
        <h3>{brief.title}</h3>
        <p>{brief.summary}</p>
      </div>

      <ResultSection number="01" title="Priorities" items={brief.priorities} />
      <ResultSection number="02" title="Next moves" items={brief.steps} ordered />
      {brief.risks.length > 0 && (
        <ResultSection number="03" title="Watch-outs" items={brief.risks} />
      )}
      {brief.questions.length > 0 && (
        <ResultSection number="04" title="Questions to resolve" items={brief.questions} />
      )}

      <section className="result-sources">
        <h4>Basis and provenance</h4>
        {brief.sources.length > 0 ? (
          <ul>
            {brief.sources.map((source, index) => (
              <li key={`${source.label}-${index}`}>
                <strong>{source.label}</strong>
                <span>{source.note}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No source basis was returned. Treat the brief as ungrounded.</p>
        )}
      </section>
    </article>
  );
}

function ResultSection({
  number,
  title,
  items,
  ordered = false,
}: {
  number: string;
  title: string;
  items: string[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <section className="result-section">
      <h4>
        <span>{number}</span>
        {title}
      </h4>
      <List>
        {items.map((item, index) => (
          <li key={`${number}-${index}`}>{item}</li>
        ))}
      </List>
    </section>
  );
}
