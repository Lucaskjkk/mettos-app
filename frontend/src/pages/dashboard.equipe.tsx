import { FormEvent, useState } from "react";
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
import { Plus } from "lucide-react";

type Member = { n: string; e: string; r: string; l: string };

const seed: Member[] = [
  { n: "Ana Ribeiro", e: "ana@minuta.app", r: "Owner", l: "Online" },
  { n: "Bruno Tavares", e: "bruno@empresa.com", r: "Admin", l: "2 hours ago" },
  { n: "Camila Souza", e: "camila@empresa.com", r: "Member", l: "Online" },
  { n: "Lucas Mendes", e: "lucas@empresa.com", r: "Member", l: "Yesterday" },
  { n: "Marina Rocha", e: "marina@empresa.com", r: "Member", l: "Online" },
  { n: "Pedro Dias", e: "pedro@empresa.com", r: "Guest", l: "3 days ago" },
];

export function TeamPage() {
  const [members, setMembers] = useState(seed);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function invite(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.includes("@")) {
      toast.error("Use a name and a valid email.");
      return;
    }
    setMembers((current) => [
      ...current,
      { n: name.trim(), e: email.trim(), r: "Member", l: "Invited" },
    ]);
    toast.success(`Invite sent to ${email.trim()}`);
    setName("");
    setEmail("");
    setOpen(false);
  }

  return (
    <div className="fade-up space-y-6">
      <PageHeader
        eyebrow="People"
        title="Team"
        description={`${members.length} people can open this workspace.`}
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" />
            Invite
          </Button>
        }
      />

      <div className="saas-card overflow-hidden">
        <div className="hidden grid-cols-[1.4fr_1.4fr_0.6fr_0.7fr] border-b hairline px-5 py-3 text-[10px] uppercase tracking-widest text-muted-foreground md:grid">
          <span>Name</span>
          <span>Email</span>
          <span>Role</span>
          <span>Activity</span>
        </div>
        {members.map((member) => (
          <div
            key={member.e}
            className="grid grid-cols-1 gap-1 border-b hairline px-5 py-4 last:border-b-0 md:grid-cols-[1.4fr_1.4fr_0.6fr_0.7fr] md:items-center"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-xs font-medium text-background">
                {member.n
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <span className="text-sm font-medium">{member.n}</span>
            </div>
            <span className="text-sm text-muted-foreground">{member.e}</span>
            <span className="text-sm">{member.r}</span>
            <span className="font-mono text-xs text-muted-foreground">{member.l}</span>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite someone</DialogTitle>
            <DialogDescription>They join as a member. You can change the role later.</DialogDescription>
          </DialogHeader>
          <form onSubmit={invite} className="mt-2 space-y-3">
            <div>
              <Label htmlFor="invite-name" className="text-xs">
                Name
              </Label>
              <Input id="invite-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="invite-email" className="text-xs">
                Email
              </Label>
              <Input
                id="invite-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <Button type="submit" className="w-full">
              Send invite
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
