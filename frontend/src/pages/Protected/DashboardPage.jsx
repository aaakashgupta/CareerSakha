import React from "react";
import { Outlet } from "react-router-dom";

import {
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { TooltipProvider } from "@/components/ui/tooltip";

import AppSidebar from "../../components/AppSidebar";

function DashboardPage() {
  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={true}>
        <div className="flex min-h-screen w-full bg-background">

          {/* Sidebar */}
          <AppSidebar />

          {/* Main Content */}
          <div className="flex flex-1 min-w-0 flex-col">

            {/* Mobile Header */}
            <header className="flex h-14 items-center gap-3 border-b px-4 md:hidden">
              <SidebarTrigger />

              <span className="font-bold text-lg">
                CareerSakha
              </span>
            </header>

            {/* Page Content */}
            <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
              <Outlet />
            </main>

          </div>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}

export default DashboardPage;