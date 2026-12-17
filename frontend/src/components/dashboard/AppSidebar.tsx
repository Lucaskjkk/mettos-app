import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings } from "lucide-react";
import { navGroups, type NavItem } from "@/lib/nav";
import { useAuth } from "@/contexts/AuthContext";

const quietItem =
  "h-8 rounded-md px-2 text-[13px] font-normal text-sidebar-foreground/75 hover:bg-white/[0.06] hover:text-sidebar-foreground data-[active=true]:!bg-white/[0.1] data-[active=true]:font-medium data-[active=true]:!text-sidebar-foreground";

function isActive(item: NavItem, path: string) {
  return item.exact ? path === item.url : path.startsWith(item.url);
}

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname: path } = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const main = navGroups.filter((group) => group.label === "Today" || group.label === "Work" || group.label === "Intelligence");
  const account = navGroups.find((group) => group.label === "Workspace");
  const start = navGroups.flatMap((group) => group.items).find((item) => item.accent);

  async function onSignOut() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <Sidebar collapsible="icon" className="border-sidebar-border">
      <SidebarHeader className="px-3 py-3">
        <Link to="/dashboard" className="flex items-center gap-2.5 rounded-md px-1 py-1">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-[12px] font-semibold text-sidebar-primary-foreground">
            M
          </div>
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <div className="text-sm font-semibold tracking-tight text-sidebar-foreground">Minuta</div>
              <div className="truncate text-[11px] text-sidebar-foreground/50">Minuta Labs</div>
            </div>
          )}
        </Link>
      </SidebarHeader>

      {start && (
        <div className="px-3 pb-1">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip="Start meeting"
                isActive={isActive(start, path)}
                className="h-8 bg-sidebar-primary text-[13px] font-medium text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground"
              >
                <Link to={start.url}>
                  <start.icon className="h-4 w-4" strokeWidth={1.75} />
                  <span>Start meeting</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      )}

      <SidebarContent className="gap-0 px-1">
        <SidebarGroup className="py-1">
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {main
                .flatMap((group) => group.items)
                .filter((item) => !item.accent)
                .map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item, path)}
                      tooltip={item.title}
                      className={quietItem}
                    >
                      <Link to={item.url}>
                        <item.icon className="h-4 w-4" strokeWidth={1.75} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {account && (
          <SidebarGroup className="mt-1 py-1">
            {!collapsed && (
              <SidebarGroupLabel className="h-7 px-3 text-[10px] font-medium uppercase tracking-[0.14em] text-sidebar-foreground/40">
                Account
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {account.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item, path)}
                      tooltip={item.title}
                      className={quietItem}
                    >
                      <Link to={item.url}>
                        <item.icon className="h-4 w-4" strokeWidth={1.75} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left text-sidebar-foreground outline-none hover:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-medium text-sidebar-foreground">
                {user?.initials ?? "U"}
              </div>
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium">{user?.name ?? "Account"}</div>
                  <div className="truncate text-[11px] text-sidebar-foreground/50">
                    {user?.email ?? "Workspace"}
                  </div>
                </div>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuItem asChild>
              <Link to="/dashboard/configuracoes">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
