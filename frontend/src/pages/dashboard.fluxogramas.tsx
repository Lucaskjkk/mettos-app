import { useState } from "react";
import { GitBranch } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";

const flows = [
  {
    t: "Enterprise client onboarding",
    type: "BPMN",
    date: "May 12",
    steps: ["Lead arrives", "Qualify", "Contract", "Kickoff"],
  },
  {
    t: "Q2 Sales pipeline",
    type: "Workflow",
    date: "May 10",
    steps: ["Discovery", "Demo", "Proposal", "Close"],
  },
  {
    t: "Incident response",
    type: "SOP",
    date: "May 8",
    steps: ["Alert", "Triage", "Fix", "Review"],
  },
  {
    t: "ERP Integration",
    type: "Timeline",
    date: "May 5",
    steps: ["Map endpoints", "Sandbox", "Cutover", "Monitor"],
  },
  {
    t: "Feature launch",
    type: "BPMN",
    date: "May 1",
    steps: ["Spec", "Build", "QA", "Release"],
  },
  {
    t: "Budget approval",
    type: "Workflow",
    date: "Apr 28",
    steps: ["Draft", "Finance", "Owner", "Locked"],
  },
];

export function FlowchartsPage() {
  const [active, setActive] = useState(flows[0].t);
  const selected = flows.find((flow) => flow.t === active) ?? flows[0];

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="Processes"
        title="Flowcharts"
        description="Each card is a process Minuta pulled out of a meeting. Select one to read the steps."
      />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {flows.map((flow) => {
            const on = flow.t === selected.t;
            return (
              <button
                key={flow.t}
                type="button"
                onClick={() => setActive(flow.t)}
                className={`saas-card p-4 text-left ${on ? "ring-2 ring-foreground" : ""}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium">{flow.t}</div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                    <GitBranch className="h-3 w-3" />
                    {flow.type}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{flow.date}</p>
                <p className="mt-3 truncate text-xs text-muted-foreground">{flow.steps.join(" → ")}</p>
              </button>
            );
          })}
        </div>

        <aside className="saas-card h-fit p-6 lg:sticky lg:top-20">
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{selected.type}</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">{selected.t}</h2>
          <p className="mt-1 text-xs text-muted-foreground">Updated {selected.date}</p>
          <ol className="mt-6 space-y-3">
            {selected.steps.map((step, index) => (
              <li key={step} className="flex items-center gap-3 text-sm">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-foreground text-[11px] text-background">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
