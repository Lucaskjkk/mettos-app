import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { AnimatedGrid } from "@/components/marketing/AnimatedGrid";

export function DashboardLayout() {
  return (
    <SidebarProvider>
      <AnimatedGrid softMask />
      <AppSidebar />
      <SidebarInset className="relative z-10 bg-transparent">
        <DashboardHeader />
        <main className="relative flex-1">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-8">
            <Outlet />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
