import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Bell, LogOut, Search } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { navGroups } from "@/lib/nav";

const notices = [
  {
    title: "ERP integration showed up again",
    detail: "7 meetings this month",
    to: "/dashboard/insights_ia",
  },
  {
    title: "2 tasks are due this week",
    detail: "From Q2 Planning",
    to: "/dashboard/tarefas",
  },
];

export function DashboardHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function onSignOut() {
    await logout();
    navigate("/login", { replace: true });
  }

  function go(url: string) {
    setOpen(false);
    navigate(url);
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b hairline bg-background/80 px-3 backdrop-blur-md md:px-4">
      <SidebarTrigger />
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden h-9 max-w-md flex-1 items-center gap-2 rounded-md border hairline bg-card/70 px-3 text-left text-sm text-muted-foreground transition-colors hover:bg-card md:flex"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="flex-1">Search meetings, tasks, pages…</span>
        <kbd className="rounded border hairline bg-muted px-1.5 py-0.5 font-mono text-[10px]">
          Ctrl K
        </kbd>
      </button>
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Search"
      >
        <Search className="h-4 w-4" />
      </Button>
      <div className="flex-1 md:hidden" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="relative h-9 w-9" aria-label="Notifications">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-72">
          <DropdownMenuLabel>Notifications</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {notices.map((notice) => (
            <DropdownMenuItem key={notice.title} asChild>
              <Link to={notice.to} className="flex flex-col items-start gap-0.5">
                <span>{notice.title}</span>
                <span className="text-xs text-muted-foreground">{notice.detail}</span>
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-full py-1 pl-2 pr-1 transition-colors hover:bg-muted">
            <span className="hidden text-sm md:inline">{user?.name ?? "User"}</span>
            <div className="grid h-7 w-7 place-items-center rounded-full bg-foreground text-xs font-medium text-background">
              {user?.initials ?? "U"}
            </div>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div>{user?.name ?? "My account"}</div>
            <div className="text-xs font-normal text-muted-foreground">{user?.email}</div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/dashboard/configuracoes">Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/dashboard/equipe">Team</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/dashboard/billing">Billing</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Jump to a page or action…" />
        <CommandList>
          <CommandEmpty>Nothing matches that.</CommandEmpty>
          {navGroups.map((group) => (
            <CommandGroup key={group.label} heading={group.label}>
              {group.items.map((item) => (
                <CommandItem key={item.url} value={`${item.title} ${item.hint}`} onSelect={() => go(item.url)}>
                  <item.icon />
                  <div className="min-w-0">
                    <div>{item.title}</div>
                    <div className="text-xs text-muted-foreground">{item.hint}</div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </header>
  );
}
