import React from "react";
import {
  LayoutDashboard,
  BarChart3,
  Building2,
  Map,
  Mic,
  FileText,
  BookOpen,
  Settings,
} from "lucide-react";
import { Link } from "react-router"; // React Router v7 ke liye
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar"; // Agar path ka error aaye toh @/components/ui/sidebar kar lena

// Menu items ki list
const menuItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Career Assessment",
    url: "/dashboard/career-assessment",
    icon: BarChart3,
  },
  {
    title: "Company Hub",
    url: "/dashboard/company-hub",
    icon: Building2,
  },
  {
    title: "Learning Roadmap",
    url: "/dashboard/roadmap",
    icon: Map,
  },
  {
    title: "Mock Interview",
    url: "/dashboard/mock-interview",
    icon: Mic,
  },
  {
    title: "Resume Analyzer",
    url: "/dashboard/resume-analyzer",
    icon: FileText,
  },
  {
    title: "Resources",
    url: "/dashboard/resources",
    icon: BookOpen,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          {/* Sidebar Ka Title */}
          <SidebarGroupLabel className="text-lg font-bold text-primary px-2 mb-4">
            CareerSakha
          </SidebarGroupLabel>
          
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <Link to={item.url} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-sidebar-accent">
                      <item.icon size={20} />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}