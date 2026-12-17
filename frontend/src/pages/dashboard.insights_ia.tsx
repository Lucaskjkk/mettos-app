import { useMemo, useState } from "react";
import { AlertTriangle, Lightbulb, Repeat, Search, Sparkles, TrendingDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/dashboard/PageHeader";

const cards = [
  {
    i: Repeat,
    t: "Recurring topic",
    d: '"ERP Integration" appeared in 7 meetings. Consider a dedicated workstream.',
  },
  {
    i: AlertTriangle,
    t: "Detected risk",
    d: "Partner API dependency was mentioned as a blocker in 3 meetings.",
  },
  {
    i: TrendingDown,
    t: "Meetings without a decision",
    d: "9% of meetings ended without a decision. An agenda template would help.",
  },
  {
    i: Lightbulb,
    t: "Suggestion",
    d: "Marina and Bruno discuss similar topics separately. A weekly sync would collapse both.",
  },
];

export function InsightsPage() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((card) => `${card.t} ${card.d}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="Intelligence"
        title="AI Insights"
        description="Patterns across the meetings already in this workspace."
        actions={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1 text-xs text-background">
            <Sparkles className="h-3 w-3" />
            4 signals
          </span>
        }
      />

      <div className="saas-card p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder='Try "ERP" or "decision"'
            className="h-11 border-transparent bg-muted/50 pl-10"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="saas-card px-6 py-12 text-center text-sm text-muted-foreground">
          No insight matches that search.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {visible.map((card) => (
            <article key={card.t} className="saas-card p-6">
              <card.i className="h-5 w-5" strokeWidth={1.5} />
              <h3 className="mt-4 font-medium">{card.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.d}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
