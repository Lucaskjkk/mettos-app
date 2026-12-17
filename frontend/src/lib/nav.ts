import {
  Code2,
  CreditCard,
  GitBranch,
  LayoutDashboard,
  ListChecks,
  Mic,
  PlayCircle,
  Plug,
  Settings,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  url: string;
  icon: LucideIcon;
  hint: string;
  exact?: boolean;
  accent?: boolean;
};

export type NavGroup = { label: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    label: "Today",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
        hint: "Overview of meetings and decisions",
        exact: true,
      },
      {
        title: "Start meeting",
        url: "/dashboard/inicio_reuniao",
        icon: PlayCircle,
        hint: "Record or schedule a meeting",
        accent: true,
      },
    ],
  },
  {
    label: "Work",
    items: [
      {
        title: "Meetings",
        url: "/dashboard/lista_reunioes",
        icon: Mic,
        hint: "History, notes and status",
      },
      {
        title: "Tasks",
        url: "/dashboard/tarefas",
        icon: ListChecks,
        hint: "Actions captured from meetings",
      },
      {
        title: "Flowcharts",
        url: "/dashboard/fluxogramas",
        icon: GitBranch,
        hint: "Processes extracted from conversations",
      },
    ],
  },
  {
    label: "Intelligence",
    items: [
      {
        title: "AI Insights",
        url: "/dashboard/insights_ia",
        icon: Sparkles,
        hint: "Patterns and recommendations",
      },
      {
        title: "Integrations",
        url: "/dashboard/integracoes",
        icon: Plug,
        hint: "Slack, Notion, calendar and more",
      },
    ],
  },
  {
    label: "Workspace",
    items: [
      {
        title: "Settings",
        url: "/dashboard/configuracoes",
        icon: Settings,
        hint: "Profile and AI preferences",
      },
      { title: "Team", url: "/dashboard/equipe", icon: Users, hint: "Members and roles" },
      {
        title: "Billing",
        url: "/dashboard/billing",
        icon: CreditCard,
        hint: "Plan, usage and invoices",
      },
      {
        title: "API",
        url: "/dashboard/api",
        icon: Code2,
        hint: "Keys and developer tools",
      },
    ],
  },
];

export const navItems = navGroups.flatMap((group) => group.items);
