import React from "react";
import {
  Users,
  BookOpen,
  ClipboardCheck,
  Trophy,
  PlusCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

function AdminDashboardPage() {
  const stats = [
    {
      title: "Total Users",
      value: "0",
      icon: Users,
      description: "Registered users",
    },
    {
      title: "Total Quizzes",
      value: "0",
      icon: BookOpen,
      description: "Available quizzes",
    },
    {
      title: "Total Attempts",
      value: "0",
      icon: ClipboardCheck,
      description: "Quiz attempts",
    },
    {
      title: "Top Performers",
      value: "0",
      icon: Trophy,
      description: "Leaderboard users",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <p className="text-sm text-muted-foreground">
          Admin Panel
        </p>

        <h1 className="text-3xl font-bold tracking-tight">
          Admin Dashboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          Manage CareerSakha users, quizzes and platform activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
              </div>

              <div className="mt-4">
                <p className="text-sm text-muted-foreground">
                  {stat.title}
                </p>

                <h2 className="mt-1 text-3xl font-bold">
                  {stat.value}
                </h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Admin Actions */}
      <div>
        <h2 className="text-xl font-semibold">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Frequently used administration tools.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">

        {/* Add Quiz */}
        <Link
          to="/dashboard/admin/add-quiz"
          className="group rounded-xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-primary/10 p-3">
              <PlusCircle className="h-6 w-6 text-primary" />
            </div>

            <ArrowRight className="h-5 w-5 text-muted-foreground transition group-hover:translate-x-1" />
          </div>

          <h3 className="mt-5 text-lg font-semibold">
            Add New Quiz
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Create a new quiz and add questions for students.
          </p>
        </Link>

        {/* Manage Quizzes */}
        <Link
          to="/dashboard/admin/quizzes"
          className="group rounded-xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="rounded-lg bg-primary/10 p-3">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>

            <ArrowRight className="h-5 w-5 text-muted-foreground transition group-hover:translate-x-1" />
          </div>

          <h3 className="mt-5 text-lg font-semibold">
            Manage Quizzes
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            View, edit and manage existing quizzes.
          </p>
        </Link>

      </div>

      {/* Notice */}
      <div className="rounded-xl border border-dashed p-6">
        <h3 className="font-semibold">
          CareerSakha Administration
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          More admin analytics and management features will be
          connected with the backend in the next steps.
        </p>
      </div>

    </div>
  );
}

export default AdminDashboardPage;