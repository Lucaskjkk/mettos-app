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
                <div className="grid aspect-[5/3] place-items-center rounded-lg border hairline bg-background/70 text-muted-foreground">
                  <FlowSketch />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium">{flow.t}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{flow.date}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <GitBranch className="h-3 w-3" />
                    {flow.type}
                  </span>
                </div>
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

function FlowSketch() {
  return (
    <svg viewBox="0 0 200 120" className="h-16 w-auto" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="24" cy="60" r="8" />
      <rect x="52" y="46" width="46" height="28" rx="4" />
      <path d="M122 36 l16 -14 l16 14 l-16 14 z" />
      <rect x="156" y="46" width="28" height="28" rx="14" />
      <path d="M32 60 H52 M98 60 H122 M154 60 H156" />
    </svg>
  );
}
