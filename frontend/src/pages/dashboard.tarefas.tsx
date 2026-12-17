import { FormEvent, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Plus } from "lucide-react";

type Status = "To do" | "In progress" | "Done";
type Task = {
  id: string;
  title: string;
  who: string;
  due: string;
  from: string;
  prio: "High" | "Medium" | "Low";
  status: Status;
};

const seed: Task[] = [
  {
    id: "erp",
    title: "Map ERP endpoints",
    who: "Marina",
    due: "Fri",
    from: "Q2 Planning",
    prio: "High",
    status: "To do",
  },
  {
    id: "api",
    title: "Partner API contingency plan",
    who: "Pedro",
    due: "Next week",
    from: "Q2 Planning",
    prio: "Medium",
    status: "To do",
  },
  {
    id: "deck",
    title: "Update sales deck",
    who: "Lucas",
    due: "May 23",
    from: "Product sync",
    prio: "Low",
    status: "To do",
  },
  {
    id: "mock",
    title: "Dashboard v2 mockups",
    who: "Bruno",
    due: "May 20",
    from: "Product roadmap",
    prio: "High",
    status: "In progress",
  },
  {
    id: "sop",
    title: "Document incident SOP",
    who: "Camila",
    due: "May 18",
    from: "Post-mortem",
    prio: "Medium",
    status: "In progress",
  },
  {
    id: "budget",
    title: "Approve Q2 budget",
    who: "Ana",
    due: "May 10",
    from: "Quarterly review",
    prio: "High",
    status: "Done",
  },
  {
    id: "hire",
    title: "Hire senior dev",
    who: "Camila",
    due: "May 8",
    from: "Hiring panel",
    prio: "Medium",
    status: "Done",
  },
];

const columns: Status[] = ["To do", "In progress", "Done"];

export function TasksPage() {
  const [tasks, setTasks] = useState(seed);
  const [draft, setDraft] = useState("");

  function move(id: string, status: Status) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, status } : task)));
  }

  function addTask(event: FormEvent) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [
      {
        id: crypto.randomUUID(),
        title,
        who: "Ana",
        due: "This week",
        from: "Manual",
        prio: "Medium",
        status: "To do",
      },
      ...current,
    ]);
    setDraft("");
  }

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="Follow-up"
        title="Tasks"
        description="Check an item to mark it done. Move work forward without leaving the board."
      />

      <form onSubmit={addTask} className="flex gap-2">
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a task…"
          className="max-w-md"
        />
        <Button type="submit" disabled={!draft.trim()}>
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </form>

      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((column) => {
          const items = tasks.filter((task) => task.status === column);
          return (
            <div key={column} className="saas-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-medium">{column}</h2>
                <span className="font-mono text-xs text-muted-foreground">{items.length}</span>
              </div>
              <div className="space-y-3">
                {items.map((task) => (
                  <div key={task.id} className="rounded-lg border hairline bg-background/70 p-3">
                    <div className="flex items-start gap-2">
                      <Checkbox
                        className="mt-0.5"
                        checked={task.status === "Done"}
                        onCheckedChange={(checked) => move(task.id, checked ? "Done" : "To do")}
                      />
                      <div className="min-w-0 flex-1">
                        <div className={`text-sm ${task.status === "Done" ? "text-muted-foreground line-through" : ""}`}>
                          {task.title}
                        </div>
                        <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                          from · {task.from}
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <div className="grid h-5 w-5 place-items-center rounded-full bg-foreground text-[9px] text-background">
                              {task.who[0]}
                            </div>
                            {task.who}
                          </div>
                          <span className="font-mono text-[10px] text-muted-foreground">{task.due}</span>
                        </div>
                        {task.status !== "Done" && (
                          <div className="mt-3 flex items-center justify-between gap-2">
                            <Badge variant="outline" className="text-[10px] font-normal">
                              {task.prio}
                            </Badge>
                            {task.status === "To do" ? (
                              <button
                                type="button"
                                className="text-[11px] text-muted-foreground hover:text-foreground"
                                onClick={() => move(task.id, "In progress")}
                              >
                                Start
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="text-[11px] text-muted-foreground hover:text-foreground"
                                onClick={() => move(task.id, "Done")}
                              >
                                Complete
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <p className="px-1 py-6 text-center text-xs text-muted-foreground">Nothing here.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
