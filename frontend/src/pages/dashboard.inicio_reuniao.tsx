import { FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/dashboard/PageHeader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar, FileText, Mic, Radio, Sparkles, Square } from "lucide-react";

const modes = [
  { i: Radio, t: "Start recording", d: "Starts immediately. Best for a room." },
  { i: Calendar, t: "Schedule meeting", d: "Pick a time and keep the context." },
  { i: Mic, t: "Live transcription", d: "Text appears as people talk." },
  { i: Sparkles, t: "Topic detection", d: "Tags the conversation as it moves." },
  { i: FileText, t: "Live insights", d: "Decisions and tasks while you are still in the room." },
];

export function StartMeetingPage() {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [mode, setMode] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [scheduled, setScheduled] = useState<{ title: string; when: string } | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  function begin(nextMode: string) {
    setMode(nextMode);
    setPickerOpen(false);
    setSeconds(0);
    setRunning(true);
    toast.success(`${nextMode} is live`);
  }

  function stop() {
    setRunning(false);
    toast("Meeting paused", { description: "The notes stay on this page until you leave." });
  }

  function schedule(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !date || !time) {
      toast.error("Add a title, date and time.");
      return;
    }
    setScheduled({ title: title.trim(), when: `${date} · ${time}` });
    toast.success("Meeting scheduled", { description: `${title.trim()} · ${date} ${time}` });
  }

  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="fade-up space-y-8">
      <PageHeader
        eyebrow="Capture"
        title="Start a meeting"
        description="Record now or put it on the calendar. The notes stay attached to the workspace."
      />

      {mode && (
        <div className="saas-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-foreground px-6 py-5 text-background">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-background/70">{mode}</p>
              <p className="mt-1 font-display text-3xl font-semibold tracking-tight">{clock}</p>
            </div>
            <Button
              variant="secondary"
              onClick={running ? stop : () => setRunning(true)}
            >
              {running ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              {running ? "Pause" : "Resume"}
            </Button>
          </div>
          <div className="grid gap-4 p-6 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Live notes</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Listening for decisions, owners and deadlines. They will land on Tasks when you stop.
              </p>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="rounded-lg border hairline px-3 py-2">Topic: product priorities</li>
              <li className="rounded-lg border hairline px-3 py-2">Owner mentioned: Marina</li>
              <li className="rounded-lg border hairline px-3 py-2">Open question: ERP timeline</li>
            </ul>
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="relative overflow-hidden rounded-2xl bg-foreground p-8 text-left text-background hover-lift"
        >
          <Mic className="h-6 w-6" strokeWidth={1.5} />
          <h3 className="mt-8 font-display text-3xl font-semibold tracking-tight">Start now</h3>
          <p className="mt-3 max-w-sm text-sm text-background/70">
            Choose how Minuta should listen. You can pause without losing the session.
          </p>
          <span className="mt-8 inline-flex text-sm">Choose a mode</span>
        </button>

        <form onSubmit={schedule} className="saas-card p-8">
          <Calendar className="h-6 w-6" strokeWidth={1.5} />
          <h3 className="mt-8 font-display text-3xl font-semibold tracking-tight">Schedule</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            A title and a time are enough to hold the slot.
          </p>
          <div className="mt-6 space-y-3">
            <div>
              <Label htmlFor="title" className="text-xs">
                Title
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Product sync"
                className="mt-1.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="date" className="text-xs">
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="time" className="text-xs">
                  Time
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  className="mt-1.5"
                />
              </div>
            </div>
            <Button type="submit" className="mt-2 w-full">
              Schedule
            </Button>
            {scheduled && (
              <p className="text-xs text-muted-foreground">
                Saved: {scheduled.title} · {scheduled.when}
              </p>
            )}
          </div>
        </form>
      </div>

      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">How should this meeting run?</DialogTitle>
            <DialogDescription>Pick one. You can pause it from the session bar.</DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-2">
            {modes.map((option) => (
              <button
                key={option.t}
                type="button"
                onClick={() => begin(option.t)}
                className="flex w-full items-start gap-4 rounded-lg border hairline p-4 text-left transition-colors hover:bg-muted"
              >
                <option.i className="mt-0.5 h-5 w-5" />
                <div>
                  <div className="text-sm font-medium">{option.t}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{option.d}</div>
                </div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
