
import React from "react";

import {
  House,
  LayoutDashboard,
  User,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  Medal,
  Building2,
  Brain,
  Sparkles,
  Map,
  FileText,
  FileSearch,
  Mic,
  MessageCircle,
  Bell,
  Settings,
  ShieldCheck,
  PlusCircle,
  ListChecks,
  Users,
  ClipboardCheck,
  CalendarCheck,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  useAuthContext,
} from "../context/AuthContext";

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

// ======================================================
// MAIN MENU
// ======================================================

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

// ======================================================
// EXPLORE & OPPORTUNITIES
// ======================================================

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
    title: "Quiz Arena",
    url: "/dashboard/company-challenges",
    icon: Medal,
  },
  {
    title: "Companies",
    url: "/dashboard/companies",
    icon: Building2,
  },
];

// ======================================================
// CAREER TOOLS
// ======================================================

const careerTools = [
  {
    title: "AI Career Twin",
    url: "/dashboard/ai-career-twin",
    icon: Sparkles,
  },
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
];

// ======================================================
// LEARNING & PRACTICE
// ======================================================

const learningTools = [
  {
    title: "Quiz Center",
    url: "/dashboard/quiz",
    icon: ClipboardCheck,
  },
  {
    title: "Weekly Checkpoint",
    url: "/dashboard/weekly-checkpoint",
    icon: CalendarCheck,
  },
];

// ======================================================
// INTERVIEW & COMMUNICATION
// ======================================================

const interviewTools = [
  {
    title: "Mock Interview",
    url: "/dashboard/mock-interview",
    icon: Mic,
  },
  {
    title: "English Speaking",
    url: "/dashboard/english-speaking",
    icon: MessageCircle,
  },
];

// ======================================================
// ORGANIZER PORTAL
// ======================================================

const organizerMenu = [
  {
    title: "Organizer Portal",
    url: "/dashboard/organizer-portal",
    icon: Building2,
  },
];

// ======================================================
// PREFERENCES
// ======================================================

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

// ======================================================
// ADMIN
// ======================================================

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
  {
    title: "Competition Review",
    url: "/dashboard/admin/competition-review",
    icon: ClipboardCheck,
  },
];

// ======================================================
// COMPONENT
// ======================================================

export function AppSidebar() {
  const location = useLocation();

  const { user } = useAuthContext();

  // Admin check
  const isAdmin = user?.role?.name === "admin";

  // Active menu check
  const isMenuActive = (url) => {
    if (url === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === url ||
      location.pathname.startsWith(`${url}/`)
    );
  };

  // Render menu
  const renderMenu = (items) => {
    return items.map((item) => {
      const Icon = item.icon;
      const isActive = isMenuActive(item.url);

      return (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton
            asChild
            isActive={isActive}
            tooltip={item.title}
            className={
              isActive
                ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                : "transition-colors hover:bg-sidebar-accent/60"
            }
          >
            <Link
              to={item.url}
              aria-current={isActive ? "page" : undefined}
              className="flex items-center gap-3 rounded-md px-3 py-2"
            >
              <Icon
                size={20}
                className="shrink-0"
              />

              <span>{item.title}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    });
  };

  // ====================================================
  // RETURN
  // ====================================================

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
    >
      <SidebarContent>

        {/* LOGO */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 py-4 text-xl font-bold text-primary">
            CareerSakha
          </SidebarGroupLabel>
        </SidebarGroup>

        {/* MAIN MENU */}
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

        {/* EXPLORE & OPPORTUNITIES */}
        <SidebarGroup>
          <SidebarGroupLabel>
            EXPLORE OPPORTUNITIES
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {renderMenu(exploreMenu)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* CAREER DEVELOPMENT */}
        <SidebarGroup>
          <SidebarGroupLabel>
            CAREER DEVELOPMENT
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {renderMenu(careerTools)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* LEARNING & PRACTICE */}
        <SidebarGroup>
          <SidebarGroupLabel>
            LEARNING & PRACTICE
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {renderMenu(learningTools)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* INTERVIEW & COMMUNICATION */}
        <SidebarGroup>
          <SidebarGroupLabel>
            INTERVIEW & COMMUNICATION
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {renderMenu(interviewTools)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ORGANIZER PORTAL */}
        <SidebarGroup>
          <SidebarGroupLabel>
            ORGANIZER
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {renderMenu(organizerMenu)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* PREFERENCES */}
        <SidebarGroup>
          <SidebarGroupLabel>
            PREFERENCES
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {renderMenu(othersMenu)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* ADMIN */}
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
