
import React from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import {
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppSidebar from "../../components/AppSidebar";
import {
  Bell,
  ChevronRight,
  LayoutDashboard,
  Search,
  Sparkles,
} from "lucide-react";

const pageDetails = {
  "/dashboard": {
    title: "Dashboard",
    description: "Your career journey starts here.",
  },
  "/dashboard/profile": {
    title: "My Profile",
    description: "Manage your professional identity.",
  },
  "/dashboard/jobs": {
    title: "Explore Jobs",
    description: "Discover opportunities that match your skills.",
  },
  "/dashboard/internships": {
    title: "Internships",
    description: "Find opportunities to gain real-world experience.",
  },
  "/dashboard/hackathons": {
    title: "Hackathons",
    description: "Build, compete and showcase your skills.",
  },
  "/dashboard/quiz": {
    title: "Quiz Center",
    description: "Practice questions, take exams and improve your skills.",
  },
  "/dashboard/weekly-checkpoint": {
    title: "Weekly Checkpoint",
    description: "Review your weekly preparation and identify weak areas.",
  },
  "/dashboard/companies": {
    title: "Company Hub",
    description: "Explore companies and prepare for opportunities.",
  },
  "/dashboard/career-assessment": {
    title: "Career Assessment",
    description: "Understand your strengths and career direction.",
  },
  "/dashboard/roadmap": {
    title: "Learning Roadmap",
    description: "Stay consistent with your learning journey.",
  },
  "/dashboard/ai-career-twin": {
    title: "AI Career Twin",
    description: "Explore your career profile and preparation insights.",
  },
  "/dashboard/resume-builder": {
    title: "Resume Builder",
    description: "Create and manage your professional resume.",
  },
  "/dashboard/resume-analyzer": {
    title: "Resume Analyzer",
    description: "Review your resume and identify improvement areas.",
  },
  "/dashboard/mock-interview": {
    title: "Mock Interview",
    description: "Practice interview questions and build confidence.",
  },
  "/dashboard/mock-interview/session": {
    title: "Interview Session",
    description: "Practice your interview responses.",
  },
  "/dashboard/mock-interview/result": {
    title: "Interview Results",
    description: "Review your interview practice results.",
  },
  "/dashboard/english-speaking": {
    title: "English Speaking",
    description: "Improve your communication skills.",
  },
  "/dashboard/notifications": {
    title: "Notifications",
    description: "Stay updated with your career activities.",
  },
  "/dashboard/settings": {
    title: "Settings",
    description: "Manage your platform preferences.",
  },
  "/dashboard/admin": {
    title: "Admin Dashboard",
    description: "Manage and monitor the platform.",
  },
  "/dashboard/admin/add-quiz": {
    title: "Create Quiz",
    description: "Prepare practice assessments for students.",
  },
  "/dashboard/admin/quizzes": {
    title: "Manage Quizzes",
    description: "Review and manage quiz content.",
  },
  "/dashboard/admin/users": {
    title: "Manage Users",
    description: "Manage platform student accounts.",
  },
};

function DashboardPage() {
  const location = useLocation();

  const currentPage =
    pageDetails[location.pathname] || {
      title: "CareerSakha",
      description: "Your career intelligence workspace.",
    };

  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={true}>
        <div className="flex min-h-screen w-full bg-slate-50 dark:bg-slate-950">

          {/* Sidebar */}
          <AppSidebar />

          {/* Main Dashboard Area */}
          <div className="flex min-w-0 flex-1 flex-col">

            {/* Top Header */}
            <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
              <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

                {/* Left Section */}
                <div className="flex min-w-0 items-center gap-3">
                  <SidebarTrigger className="shrink-0" />

                  <div className="hidden h-8 w-px bg-slate-200 dark:bg-slate-700 sm:block" />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <LayoutDashboard className="hidden h-4 w-4 text-indigo-600 sm:block" />

                      <h1 className="truncate text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                        {currentPage.title}
                      </h1>
                    </div>

                    <p className="hidden truncate text-xs text-slate-500 sm:block">
                      {currentPage.description}
                    </p>
                  </div>
                </div>

                {/* Right Section */}
                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    to="/dashboard/jobs"
                    className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 md:flex"
                  >
                    <Search className="h-4 w-4" />
                    Explore Jobs
                  </Link>

                  <Link
                    to="/dashboard/notifications"
                    aria-label="Notifications"
                    className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Bell className="h-4 w-4" />
                  </Link>

                  <Link
                    to="/dashboard/profile"
                    aria-label="My Profile"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/20 transition hover:scale-105"
                  >
                    <Sparkles className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </header>

            {/* Breadcrumb */}
            <div className="border-b border-slate-200/70 bg-white/60 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Link
                  to="/dashboard"
                  className="transition hover:text-indigo-600"
                >
                  CareerSakha
                </Link>

                <ChevronRight className="h-3 w-3" />

                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {currentPage.title}
                </span>
              </div>
            </div>

            {/* Page Content */}
            <main className="w-full min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
              <div className="mx-auto w-full max-w-[1600px]">
                <Outlet />
              </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
                <p>
                  © {new Date().getFullYear()} CareerSakha. All rights reserved.
                </p>

                <p className="flex items-center gap-1">
                  Built for your career journey
                  <Sparkles className="h-3 w-3 text-indigo-500" />
                </p>
              </div>
            </footer>

          </div>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}

export default DashboardPage;
