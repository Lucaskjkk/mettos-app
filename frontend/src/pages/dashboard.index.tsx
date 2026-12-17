import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowUpRight, CheckCircle2, Clock, Mic, Sparkles, TrendingDown, TrendingUp } from "lucide-react";

const kpis = [
  { l: "Meetings this week", v: "12", d: "+3 vs last week", up: true },
  { l: "Time in meetings", v: "8h 42m", d: "1h 12m less", up: false },
  { l: "Decisions made", v: "47", d: "+11", up: true },
  { l: "Without a decision", v: "9%", d: "4pp less", up: false },
];

const upcoming = [
  { t: "Product sync", w: "Today, 3:00 pm", who: "5 people", to: "/dashboard/lista_reunioes" },
  { t: "1:1 with Bruno", w: "Tomorrow, 10:00 am", who: "2 people", to: "/dashboard/lista_reunioes" },
  { t: "Quarterly review", w: "Friday, 2:00 pm", who: "12 people", to: "/dashboard/lista_reunioes" },
];

const nextActions = [
  { t: "Map ERP endpoints", who: "Marina", due: "Friday" },
  { t: "Dashboard v2 mockups", who: "Bruno", due: "May 20" },
  { t: "Document incident SOP", who: "Camila", due: "May 18" },
];

export function DashboardOverview() {
  const { user } = useAuth();
  const first = user?.first_name || user?.name?.split(" ")[0] || "there";

  return (
    <div className="fade-up space-y-8">
      <PageHeader
        eyebrow="Overview"
        title={`Good morning, ${first}.`}
        description="Decisions, follow-ups and the meetings still ahead of you."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to="/dashboard/insights_ia">
                <Sparkles className="h-4 w-4" />
                Insights
              </Link>
            </Button>
            <Button asChild>
              <Link to="/dashboard/inicio_reuniao">
                <Mic className="h-4 w-4" />
                Start meeting
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.l} className="saas-card p-5">
            <p className="text-xs text-muted-foreground">{kpi.l}</p>
            <div className="mt-2 font-display text-3xl font-semibold tracking-tight">{kpi.v}</div>
            <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
              {kpi.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {kpi.d}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="saas-card p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-medium">Time by topic</h2>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">42h total</span>
          </div>
          <div className="space-y-4">
            {[
              { t: "Q2 Planning", h: 14, p: 78 },
              { t: "ERP Integration", h: 9, p: 52 },
              { t: "Customer success", h: 7, p: 40 },
              { t: "Hiring", h: 6, p: 34 },
              { t: "Product roadmap", h: 4, p: 24 },
              { t: "Other", h: 2, p: 12 },
            ].map((row) => (
              <div key={row.t}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span>{row.t}</span>
                  <span className="font-mono text-muted-foreground">{row.h}h</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-foreground" style={{ width: `${row.p}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="saas-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-medium">Up next</h2>
              <Link
                to="/dashboard/lista_reunioes"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                All meetings <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {upcoming.map((meeting) => (
                <Link
                  key={meeting.t}
                  to={meeting.to}
                  className="block rounded-lg border hairline px-3 py-2.5 transition-colors hover:bg-muted/60"
                >
                  <div className="text-sm font-medium">{meeting.t}</div>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {meeting.w}
                    </span>
                    <span>{meeting.who}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="saas-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-medium">Open actions</h2>
              <Link
                to="/dashboard/tarefas"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                Board <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            <ul className="space-y-3">
              {nextActions.map((action) => (
                <li key={action.t} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <div>{action.t}</div>
                    <div className="text-xs text-muted-foreground">
                      {action.who} · {action.due}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
