import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Calendar, Mic } from "lucide-react";

export function StartMeetingPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [scheduled, setScheduled] = useState<{ title: string; when: string } | null>(null);

  function startNow() {
    navigate("/dashboard/inicio_reuniao/ao-vivo", {
      state: { title: title.trim() || "Live meeting" },
    });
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

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="Meetings"
        title="Start a meeting"
        description="Schedule it for later, or start one now. Nothing records until you start it."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="saas-card flex flex-col p-5">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Mic className="h-4 w-4" />
            Start now
          </div>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">
            Opens the recording. Notes and the summary fill in as the meeting is understood.
          </p>
          <div className="mt-5">
            <Label htmlFor="live-title" className="text-xs">
              Title
            </Label>
            <Input
              id="live-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Product sync"
              className="mt-1.5"
            />
          </div>
          <Button type="button" className="mt-4 w-fit" onClick={startNow}>
            Start meeting
          </Button>
        </div>

        <form onSubmit={schedule} className="saas-card p-5">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Calendar className="h-4 w-4" />
            Schedule
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            A planned meeting stays on the calendar. It does not start recording.
          </p>
          <div className="mt-5 space-y-3">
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
            <Button type="submit" variant="outline" className="w-full">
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
    </div>
  );
}
