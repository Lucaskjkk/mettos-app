import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/dashboard/PageHeader";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Search } from "lucide-react";

type Meeting = {
  t: string;
  date: string;
  who: string[];
  dur: string;
  status: "Completed" | "In review" | "Draft";
  tags: string[];
  summary: string;
  decisions: string[];
};

const meetings: Meeting[] = [
  {
    t: "Q2 Planning",
    date: "May 12",
    who: ["AR", "LM", "PD"],
    dur: "47m",
    status: "Completed",
    tags: ["Strategy", "ERP"],
    summary: "Locked the Q2 priorities and named owners for the ERP workstream.",
    decisions: ["ERP endpoints mapped by Friday", "Partner API gets a contingency plan"],
  },
  {
    t: "Product sync",
    date: "May 10",
    who: ["AR", "BT"],
    dur: "32m",
    status: "Completed",
    tags: ["Product"],
    summary: "Reviewed dashboard v2 scope and cut the extra reporting view.",
    decisions: ["Ship mockups by May 20", "Keep the cream and ink palette"],
  },
  {
    t: "1:1 Camila",
    date: "May 9",
    who: ["AR", "CS"],
    dur: "24m",
    status: "Completed",
    tags: ["People"],
    summary: "Hiring panel feedback and the senior role timeline.",
    decisions: ["Move the senior offer to this week"],
  },
  {
    t: "Partner kickoff",
    date: "May 7",
    who: ["AR", "LM", "PD", "JS"],
    dur: "1h12",
    status: "In review",
    tags: ["Sales", "ERP"],
    summary: "Kickoff notes are waiting for Ana to confirm the commercial terms.",
    decisions: ["Confirm the API dependency before the next call"],
  },
  {
    t: "Sprint 23 retrospective",
    date: "May 3",
    who: ["AR", "BT", "JS", "MR"],
    dur: "55m",
    status: "Completed",
    tags: ["Engineering"],
    summary: "Incident response was the main theme. The SOP still needs an owner.",
    decisions: ["Camila documents the incident SOP"],
  },
  {
    t: "Hiring panel",
    date: "May 2",
    who: ["AR", "CS", "BT"],
    dur: "40m",
    status: "Draft",
    tags: ["Hiring"],
    summary: "Draft notes from the panel. Summary has not been shared yet.",
    decisions: ["Share the scorecard with the team"],
  },
];

const filters = ["All", "Completed", "In review", "Draft"] as const;

export function MeetingsListPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<Meeting | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return meetings.filter((meeting) => {
      const matchesStatus = filter === "All" || meeting.status === filter;
      const haystack = [meeting.t, meeting.date, ...meeting.who, ...meeting.tags, meeting.status]
        .join(" ")
        .toLowerCase();
      return matchesStatus && (!q || haystack.includes(q));
    });
  }, [query, filter]);

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="History"
        title="Meetings"
        description="Open a row to read the summary and the decisions that came out of it."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-3 py-1 text-xs transition-colors ${
                filter === item
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by title, tag, person…"
            className="pl-8"
          />
        </div>
      </div>

      <div className="saas-card overflow-hidden">
        <div className="hidden grid-cols-[1.4fr_0.7fr_0.9fr_0.5fr_1fr_0.7fr] border-b hairline px-5 py-3 text-[10px] uppercase tracking-widest text-muted-foreground md:grid">
          <span>Meeting</span>
          <span>Date</span>
          <span>People</span>
          <span>Time</span>
          <span>Tags</span>
          <span>Status</span>
        </div>
        {visible.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-muted-foreground">
            No meetings match that filter.
          </div>
        ) : (
          visible.map((meeting) => (
            <button
              key={meeting.t}
              type="button"
              onClick={() => setSelected(meeting)}
              className="grid w-full grid-cols-1 gap-2 border-b hairline px-5 py-4 text-left transition-colors last:border-b-0 hover:bg-muted/50 md:grid-cols-[1.4fr_0.7fr_0.9fr_0.5fr_1fr_0.7fr] md:items-center md:gap-0"
            >
              <span className="text-sm font-medium">{meeting.t}</span>
              <span className="font-mono text-sm text-muted-foreground">{meeting.date}</span>
              <div className="flex -space-x-1.5">
                {meeting.who.map((person) => (
                  <div
                    key={person}
                    className="grid h-6 w-6 place-items-center rounded-full bg-foreground text-[9px] font-medium text-background ring-2 ring-card"
                  >
                    {person}
                  </div>
                ))}
              </div>
              <span className="font-mono text-sm text-muted-foreground">{meeting.dur}</span>
              <div className="flex flex-wrap gap-1">
                {meeting.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-[10px] font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
              <span className="text-xs">{meeting.status}</span>
            </button>
          ))
        )}
      </div>

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">{selected.t}</SheetTitle>
                <SheetDescription>
                  {selected.date} · {selected.dur} · {selected.status}
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <p className="text-sm leading-relaxed">{selected.summary}</p>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    Decisions
                  </p>
                  <ul className="mt-3 space-y-2">
                    {selected.decisions.map((decision) => (
                      <li key={decision} className="rounded-lg border hairline px-3 py-2 text-sm">
                        {decision}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
