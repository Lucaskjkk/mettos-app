import { Link, useLocation } from "react-router-dom";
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
import { navGroups } from "@/lib/nav";
import { useAuth } from "@/contexts/AuthContext";

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname: path } = useLocation();
  const { user } = useAuth();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/dashboard" className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-sidebar-primary text-[11px] font-semibold text-sidebar-primary-foreground">
            M
          </div>
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <div className="font-semibold text-sidebar-foreground">Minuta</div>
              <div className="text-[11px] text-sidebar-foreground/55">Meeting workspace</div>
            </div>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            {!collapsed && (
              <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-sidebar-foreground/45">
                {group.label}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = item.exact ? path === item.url : path.startsWith(item.url);
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        tooltip={item.title}
                        className={
                          item.accent && active
                            ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground"
                            : ""
                        }
                      >
                        <Link to={item.url}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <Link
          to="/dashboard/configuracoes"
          className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sidebar-primary text-[11px] font-medium text-sidebar-primary-foreground">
            {user?.initials ?? "U"}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">{user?.name ?? "Account"}</div>
              <div className="truncate text-[11px] text-sidebar-foreground/55">
                {user?.email ?? "Workspace"}
              </div>
            </div>
          )}
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
