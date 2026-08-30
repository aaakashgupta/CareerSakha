import React from "react";

import {
  House,
  LayoutDashboard,
  User,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  Building2,
  Brain,
  Map,
  FileText,
  FileSearch,
  Mic,
  Bell,
  Settings,
  ShieldCheck,
  PlusCircle,
  ListChecks,
  Users,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import { useAuthContext } from "../context/AuthContext";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";


// =====================================================
// MAIN MENU
// =====================================================

const mainMenu = [
  {
    title: "Home",
    url: "/",
    icon: House,
  },

  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    title: "Profile",
    url: "/dashboard/profile",
    icon: User,
  },
];


// =====================================================
// EXPLORE
// =====================================================

const exploreMenu = [
  {
    title: "Jobs",
    url: "/dashboard/jobs",
    icon: BriefcaseBusiness,
  },

  {
    title: "Internships",
    url: "/dashboard/internships",
    icon: GraduationCap,
  },

  {
    title: "Hackathons",
    url: "/dashboard/hackathons",
    icon: Trophy,
  },

  {
    title: "Companies",
    url: "/dashboard/companies",
    icon: Building2,
  },
];


// =====================================================
// CAREER TOOLS
// =====================================================

const careerTools = [
  {
    title: "Career Assessment",
    url: "/dashboard/career-assessment",
    icon: Brain,
  },

  {
    title: "Learning Roadmap",
    url: "/dashboard/roadmap",
    icon: Map,
  },

  {
    title: "Resume Builder",
    url: "/dashboard/resume-builder",
    icon: FileText,
  },

  {
    title: "Resume Analyzer",
    url: "/dashboard/resume-analyzer",
    icon: FileSearch,
  },

  {
    title: "Mock Interview",
    url: "/dashboard/mock-interview",
    icon: Mic,
  },
];


// =====================================================
// OTHERS
// =====================================================

const othersMenu = [
  {
    title: "Notifications",
    url: "/dashboard/notifications",
    icon: Bell,
  },

  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];


// =====================================================
// ADMIN
// =====================================================

const adminMenu = [
  {
    title: "Admin Dashboard",
    url: "/dashboard/admin",
    icon: ShieldCheck,
  },

  {
    title: "Add Quiz",
    url: "/dashboard/admin/add-quiz",
    icon: PlusCircle,
  },

  {
    title: "Manage Quizzes",
    url: "/dashboard/admin/quizzes",
    icon: ListChecks,
  },

  {
    title: "Manage Users",
    url: "/dashboard/admin/users",
    icon: Users,
  },
];


// =====================================================
// SIDEBAR COMPONENT
// =====================================================

export function AppSidebar() {

  const location = useLocation();

  const { user } = useAuthContext();

  const isAdmin =
    user?.role?.name === "admin";


  // ===================================================
  // RENDER MENU
  // ===================================================

  const renderMenu = (items) => {

    return items.map((item) => {

      const Icon = item.icon;


      // Exact active route

      const isExactMatch =
        location.pathname === item.url;


      // Child routes

      const hasChildRoute =
        item.url !== "/" &&
        location.pathname.startsWith(
          `${item.url}/`
        );


      const isActive =
        isExactMatch ||
        hasChildRoute;


      return (
        <SidebarMenuItem
          key={item.title}
        >

          <SidebarMenuButton
            asChild
            tooltip={item.title}
            className={
              isActive
                ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                : ""
            }
          >

            <Link
              to={item.url}
              className="flex items-center gap-3 rounded-md px-3 py-2"
            >

              <Icon
                size={20}
                className="shrink-0"
              />

              <span>
                {item.title}
              </span>

            </Link>

          </SidebarMenuButton>

        </SidebarMenuItem>
      );
    });
  };


  // ===================================================
  // UI
  // ===================================================

  return (

    <Sidebar
      variant="sidebar"
      collapsible="icon"
    >

      <SidebarContent>


        {/* =================================================
            LOGO
        ================================================= */}

        <SidebarGroup>

          <SidebarGroupLabel className="px-2 py-4 text-xl font-bold text-primary">

            CareerSakha

          </SidebarGroupLabel>

        </SidebarGroup>


        {/* =================================================
            MAIN MENU
        ================================================= */}

        <SidebarGroup>

          <SidebarGroupLabel>
            MAIN MENU
          </SidebarGroupLabel>

          <SidebarGroupContent>

            <SidebarMenu>

              {renderMenu(mainMenu)}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>


        {/* =================================================
            EXPLORE
        ================================================= */}

        <SidebarGroup>

          <SidebarGroupLabel>
            EXPLORE
          </SidebarGroupLabel>

          <SidebarGroupContent>

            <SidebarMenu>

              {renderMenu(exploreMenu)}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>


        {/* =================================================
            CAREER TOOLS
        ================================================= */}

        <SidebarGroup>

          <SidebarGroupLabel>
            CAREER TOOLS
          </SidebarGroupLabel>

          <SidebarGroupContent>

            <SidebarMenu>

              {renderMenu(careerTools)}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>


        {/* =================================================
            OTHERS
        ================================================= */}

        <SidebarGroup>

          <SidebarGroupLabel>
            OTHERS
          </SidebarGroupLabel>

          <SidebarGroupContent>

            <SidebarMenu>

              {renderMenu(othersMenu)}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>


        {/* =================================================
            ADMIN
        ================================================= */}

        {isAdmin && (

          <SidebarGroup>

            <SidebarGroupLabel>
              ADMIN CONTROLS
            </SidebarGroupLabel>

            <SidebarGroupContent>

              <SidebarMenu>

                {renderMenu(adminMenu)}

              </SidebarMenu>

            </SidebarGroupContent>

          </SidebarGroup>

        )}

      </SidebarContent>

    </Sidebar>
  );
}


export default AppSidebar;