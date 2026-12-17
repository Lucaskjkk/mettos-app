import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { useAuth } from "@/contexts/AuthContext";

export function SettingsPage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [workspace, setWorkspace] = useState("Minuta Labs");
  const [tasks, setTasks] = useState(true);
  const [flows, setFlows] = useState(true);
  const [mail, setMail] = useState(false);

  function save(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    toast.success("Settings saved", { description: `${workspace} · ${email}` });
  }

  return (
    <form onSubmit={save} className="fade-up mx-auto max-w-3xl space-y-6">
      <PageHeader
        eyebrow="Workspace"
        title="Settings"
        description="Profile, workspace name and what the AI is allowed to do after a meeting."
      />

      <div className="saas-card divide-y divide-border">
        <section className="space-y-4 p-6">
          <h2 className="text-sm font-medium">Profile</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name" className="text-xs">
                Name
              </Label>
              <Input id="name" className="mt-1.5" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="email" className="text-xs">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                className="mt-1.5"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
        </section>
        <section className="space-y-4 p-6">
          <h2 className="text-sm font-medium">Workspace</h2>
          <div>
            <Label htmlFor="workspace" className="text-xs">
              Workspace name
            </Label>
            <Input
              id="workspace"
              className="mt-1.5"
              value={workspace}
              onChange={(e) => setWorkspace(e.target.value)}
            />
          </div>
        </section>
        <section className="space-y-4 p-6">
          <h2 className="text-sm font-medium">AI preferences</h2>
          <Toggle label="Detect tasks automatically" checked={tasks} onCheckedChange={setTasks} />
          <Toggle label="Build a flowchart after each meeting" checked={flows} onCheckedChange={setFlows} />
          <Toggle label="Email the summary" checked={mail} onCheckedChange={setMail} />
        </section>
        <div className="flex justify-end p-6">
          <Button type="submit">Save changes</Button>
        </div>
      </div>
    </form>
  );
}

function Toggle({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <span className="text-sm">{label}</span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
