import { ProductionWorkbench } from "./production-workbench";

const workflow = [
  ["01", "Frame", "Name the decision, stage, and constraints."],
  ["02", "Generate", "Create a source-aware working brief."],
  ["03", "Review", "Edit, question, and approve every recommendation."],
] as const;

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Wave Factory home">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>Wave Factory</span>
        </a>
        <div className="header-status">
          <span className="status-dot" aria-hidden="true" />
          Review-first workspace
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="eyebrow">Production intelligence / human judgment</div>
        <h1 id="hero-title">
          Turn studio friction into a <em>clear next move.</em>
        </h1>
        <p>
          Build a practical production brief from the decision in front of you. Every
          output stays a draft, shows its basis, and waits for your ear.
        </p>

        <ol className="workflow" aria-label="Workflow">
          {workflow.map(([number, title, copy]) => (
            <li key={number}>
              <span>{number}</span>
              <div>
                <strong>{title}</strong>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ProductionWorkbench />

      <footer>
        <span>Wave Factory Production Assistant</span>
        <span>AI drafts. You decide.</span>
      </footer>
    </main>
  );
}
