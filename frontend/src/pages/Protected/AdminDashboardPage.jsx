
import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  ClipboardCheck,
  Trophy,
  PlusCircle,
  ArrowRight,
  LayoutDashboard,
  Building2,
  BriefcaseBusiness,
  GraduationCap,
  ShieldCheck,
  Activity,
  Settings,
  FileText,
  Sparkles,
  ChartNoAxesCombined,
  Clock3,
  ExternalLink,
  Info,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Total Students",
    value: "—",
    description: "Registered student accounts",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-500/10",
  },
  {
    title: "Total Quizzes",
    value: "—",
    description: "Available assessment quizzes",
    icon: BookOpen,
    color: "text-violet-600",
    bg: "bg-violet-500/10",
  },
  {
    title: "Quiz Attempts",
    value: "—",
    description: "Total student submissions",
    icon: ClipboardCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Top Performers",
    value: "—",
    description: "Leaderboard participants",
    icon: Trophy,
    color: "text-amber-600",
    bg: "bg-amber-500/10",
  },
];

const quickActions = [
  {
    title: "Create New Quiz",
    description: "Add questions, categories and assessment settings.",
    icon: PlusCircle,
    href: "/dashboard/admin/add-quiz",
    color: "text-primary",
    bg: "bg-primary/10",
    tag: "Quiz Management",
  },
  {
    title: "Student Profiles",
    description: "Open the student profile area and review profile features.",
    icon: GraduationCap,
    href: "/dashboard/profile",
    color: "text-blue-600",
    bg: "bg-blue-500/10",
    tag: "Student Experience",
  },
  {
    title: "Company Hub",
    description: "Explore company information and career resources.",
    icon: Building2,
    href: "/dashboard/companies",
    color: "text-violet-600",
    bg: "bg-violet-500/10",
    tag: "Company Directory",
  },
  {
    title: "Opportunities",
    description: "View available job and internship sections.",
    icon: BriefcaseBusiness,
    href: "/dashboard/jobs",
    color: "text-emerald-600",
    bg: "bg-emerald-500/10",
    tag: "Career Opportunities",
  },
];

const managementItems = [
  {
    title: "Quiz Administration",
    description: "Create and maintain assessment content.",
    icon: BookOpen,
    href: "/dashboard/admin/add-quiz",
  },
  {
    title: "Career Resources",
    description: "Review the learning roadmap and preparation experience.",
    icon: FileText,
    href: "/dashboard/roadmap",
  },
  {
    title: "Platform Settings",
    description: "Open platform preferences and settings.",
    icon: Settings,
    href: "/dashboard/settings",
  },
];

function AdminDashboardPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-7 pb-10">
      {/* HEADER */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 text-xs font-semibold text-primary">
              <ShieldCheck size={13} />
              ADMIN CONTROL CENTER
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Admin Dashboard
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Manage CareerSakha's learning ecosystem, assessment content and
            career platform experience from one place.
          </p>
        </div>

        <Button asChild className="gap-2 rounded-xl">
          <Link to="/dashboard/admin/add-quiz">
            <PlusCircle size={17} />
            Create New Quiz
          </Link>
        </Button>
      </div>

      {/* WELCOME PANEL */}
      <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent">
        <CardContent className="relative flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-primary">
              <Sparkles size={18} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                CareerSakha Administration
              </span>
            </div>

            <h2 className="text-xl font-bold sm:text-2xl">
              Build a better career experience.
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Keep learning resources organized, maintain assessment quality
              and improve the student journey across the platform.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild size="sm" className="gap-2 rounded-xl">
                <Link to="/dashboard/admin/add-quiz">
                  Manage Assessments
                  <ArrowRight size={15} />
                </Link>
              </Button>

              <Button asChild size="sm" variant="outline" className="rounded-xl">
                <Link to="/dashboard/companies">
                  Explore Companies
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative hidden h-36 w-36 shrink-0 items-center justify-center rounded-[2rem] border border-primary/15 bg-background/60 shadow-sm sm:flex">
            <div className="absolute inset-3 rounded-[1.5rem] border border-primary/10" />
            <LayoutDashboard size={58} className="text-primary" />
            <div className="absolute -right-2 -top-2 rounded-xl border bg-background p-2 text-primary shadow-sm">
              <Activity size={18} />
            </div>
            <div className="absolute -bottom-2 -left-2 rounded-xl border bg-background p-2 text-primary shadow-sm">
              <ChartNoAxesCombined size={18} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ANALYTICS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Platform Overview</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Key platform metrics.
            </p>
          </div>
          <span className="rounded-lg border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground">
            Awaiting API data
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
              >
                <Card className="h-full rounded-2xl transition-shadow hover:shadow-md">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                        <Icon size={21} />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Not connected
                      </span>
                    </div>

                    <div className="mt-5">
                      <p className="text-sm text-muted-foreground">
                        {stat.title}
                      </p>
                      <h3 className="mt-1 text-3xl font-bold tabular-nums">
                        {stat.value}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold">Quick Actions</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Frequently used platform sections.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {quickActions.map((action, index) => {
            const Icon = action.icon;

            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <Link
                  to={action.href}
                  className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Card className="h-full rounded-2xl transition-all duration-200 group-hover:-translate-y-1 group-hover:border-primary/30 group-hover:shadow-lg">
                    <CardContent className="p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div className={`rounded-xl p-3 ${action.bg} ${action.color}`}>
                          <Icon size={23} />
                        </div>

                        <ArrowRight
                          size={19}
                          className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                        />
                      </div>

                      <div className="mt-5">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {action.tag}
                        </span>
                        <h3 className="mt-1 text-lg font-bold">
                          {action.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* MANAGEMENT */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold">Platform Management</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Shortcuts to important platform areas.
          </p>
        </div>

        <Card className="overflow-hidden rounded-2xl">
          <CardContent className="divide-y p-0">
            {managementItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.href}
                  className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/40 sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-xl bg-muted p-3 text-muted-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={17}
                    className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                  />
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </section>

      {/* SYSTEM STATUS */}
      <Card className="rounded-2xl border-dashed">
        <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
            <Info size={19} />
          </div>

          <div>
            <h3 className="font-semibold">Admin analytics integration</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              This dashboard currently provides frontend navigation and
              administration shortcuts. Live student counts, quiz analytics,
              activity logs and user management require dedicated backend
              admin APIs. The metric cards intentionally show unavailable
              values instead of invented statistics.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AdminDashboardPage;
