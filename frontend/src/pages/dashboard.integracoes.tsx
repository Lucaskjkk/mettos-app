import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/PageHeader";

const seed = [
  { t: "Slack", d: "Sends summaries and tasks to channels.", on: true },
  { t: "Notion", d: "Syncs meeting minutes to a database.", on: true },
  { t: "Jira", d: "Creates issues from detected tasks.", on: false },
  { t: "Microsoft Teams", d: "Notifications and the official bot.", on: false },
  { t: "Trello", d: "Adds cards to the project board.", on: false },
  { t: "Google Calendar", d: "Imports events and links meetings.", on: true },
];

export function IntegrationsPage() {
  const [tools, setTools] = useState(seed);
  const connected = tools.filter((tool) => tool.on).length;

  function toggle(name: string) {
    setTools((current) =>
      current.map((tool) => {
        if (tool.t !== name) return tool;
        const on = !tool.on;
        toast.success(on ? `${name} connected` : `${name} disconnected`);
        return { ...tool, on };
      }),
    );
  }

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="Connections"
        title="Integrations"
        description={`${connected} of ${tools.length} tools are sending notes out of Minuta.`}
      />

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <div key={tool.t} className="saas-card flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-foreground font-medium text-background">
                {tool.t[0]}
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground">
                <span className={`h-1.5 w-1.5 rounded-full ${tool.on ? "bg-foreground" : "bg-muted-foreground/40"}`} />
                {tool.on ? "Connected" : "Off"}
              </span>
            </div>
            <h3 className="mt-5 font-medium">{tool.t}</h3>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{tool.d}</p>
            <Button
              variant={tool.on ? "outline" : "default"}
              size="sm"
              className="mt-5 w-fit"
              onClick={() => toggle(tool.t)}
            >
              {tool.on ? "Disconnect" : "Connect"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
