import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mic, Square } from "lucide-react";

const points = [
  {
    label: "Priority",
    text: "Q2 planning stays the focus. The room does not want a longer agenda.",
  },
  {
    label: "Owner",
    text: "Marina maps the ERP endpoints by Friday.",
  },
  {
    label: "Scope",
    text: "Dashboard v2 drops the extra reporting view.",
  },
  {
    label: "Risk",
    text: "The partner API blocks the cutover if the sandbox slips.",
  },
];

const summaries = [
  "Listening. No decision yet.",
  "The meeting is about Q2 planning. The group wants a shorter list of topics.",
  "Marina owns the ERP map. The priority for the room is set.",
  "Dashboard v2 drops the extra report. Three points are in place.",
  "Four points are settled: priority, owner, scope, and the partner API risk.",
];

export function RecordingPage() {
  const location = useLocation();
  const title = (location.state as { title?: string } | null)?.title || "Live meeting";
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || revealed >= points.length) return;
    const id = window.setTimeout(() => setRevealed((value) => value + 1), 1800);
    return () => window.clearTimeout(id);
  }, [running, revealed]);

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const summary = summaries[Math.min(revealed, summaries.length - 1)] ?? summaries[0];

  return (
    <div className="fade-up space-y-5">
      <div className="saas-card flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div className="flex items-center gap-3">
          <span
            className={`grid h-9 w-9 place-items-center rounded-full bg-foreground text-background ${running ? "blink" : "opacity-60"}`}
          >
            <Mic className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
              <span className="text-xs text-muted-foreground">{running ? "Recording" : "Paused"}</span>
            </div>
            <p className="text-xs text-muted-foreground">Ana Ribeiro · in the room</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-mono text-2xl font-medium tabular-nums">{clock}</p>
          <Button variant="outline" onClick={() => setRunning((value) => !value)}>
            {running ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {running ? "Pause" : "Resume"}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_0.7fr]">
        <section className="saas-card p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-sm font-medium">Good points</h2>
            <p className="text-xs text-muted-foreground">
              {revealed === 0 ? "Waiting for the first point" : `${revealed} of ${points.length}`}
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {points.map((point, index) => {
              const ready = index < revealed;
              return (
                <article
                  key={point.label}
                  className={`min-h-36 rounded-lg border p-4 ${
                    ready
                      ? "border-transparent bg-[oklch(0.96_0.03_95)] text-foreground shadow-sm"
                      : "border-dashed border-border bg-muted/30 text-muted-foreground"
                  }`}
                >
                  <p className="text-[11px] font-medium uppercase tracking-wide">{point.label}</p>
                  <p className={`mt-3 text-sm leading-relaxed ${ready ? "" : "opacity-70"}`}>
                    {ready ? point.text : "Listening…"}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="saas-card h-fit p-5 lg:sticky lg:top-20">
          <h2 className="text-sm font-medium">Summary</h2>
          <p className="mt-3 text-sm leading-relaxed">{summary}</p>
          <ul className="mt-5 space-y-2">
            {points.slice(0, revealed).map((point) => (
              <li
                key={point.label}
                className="border-t hairline pt-2 text-xs text-muted-foreground first:border-t-0 first:pt-0"
              >
                <span className="font-medium text-foreground">{point.label}.</span> {point.text}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
