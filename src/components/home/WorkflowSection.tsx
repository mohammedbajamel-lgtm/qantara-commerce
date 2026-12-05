import type { Dictionary } from "@/i18n/dictionaries";

interface WorkflowSectionProps {
  dict: Dictionary;
}

/**
 * Compact 6-Step Horizontal Pipeline — communicates the full Product Studio
 * workflow visually in a single scannable strip.
 */
export function WorkflowSection({ dict }: WorkflowSectionProps) {
  const wf = dict.workflowSection;

  return (
    <section id="workflow" className="border-t border-border-dark bg-obsidian py-16 text-ink-dark sm:py-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="section-heading text-2xl text-ink-dark sm:text-3xl">{wf.title}</h2>
          <p className="text-xs text-ink-dark-muted">{wf.controlNote}</p>
        </div>

        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {wf.steps.map((step) => (
            <li
              key={step.number}
              className="rounded-[var(--radius-lg)] border border-border-dark bg-obsidian-elevated p-4"
            >
              <span className="font-mono text-xs text-emerald-luminous">{step.number}</span>
              <h3 className="mt-2 text-sm font-semibold leading-snug text-ink-dark">
                {step.title}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
