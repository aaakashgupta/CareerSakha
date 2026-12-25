
import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  BellRing,
  Check,
  CheckCheck,
  Trash2,
  Search,
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  BookOpen,
  Settings,
  Info,
  Filter,
  Inbox,
  Clock3,
  X,
  CheckCircle2,
  Sparkles,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const STORAGE_KEY = "careerSakhaNotifications";

const initialNotifications = [
  {
    id: "welcome-1",
    title: "Welcome to CareerSakha!",
    message:
      "Your career journey starts here. Complete your profile to get more relevant career recommendations.",
    category: "system",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
  {
    id: "profile-1",
    title: "Complete your career profile",
    message:
      "Add your skills, education and career preferences to build a more useful career profile.",
    category: "learning",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  {
    id: "resume-1",
    title: "Your Resume Studio is ready",
    message:
      "Create your resume and review your profile information before applying for opportunities.",
    category: "system",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: "interview-1",
    title: "Practice your interview skills",
    message:
      "Visit Mock Interview to practice technical and HR questions at your own pace.",
    category: "interview",
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
  },
  {
    id: "jobs-1",
    title: "Explore career opportunities",
    message:
      "Check the opportunities section to discover jobs and internships that may match your interests.",
    category: "jobs",
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
];

const categories = [
  { id: "all", label: "All notifications", icon: Bell },
  { id: "unread", label: "Unread", icon: BellRing },
  { id: "jobs", label: "Jobs & Internships", icon: BriefcaseBusiness },
  { id: "interview", label: "Interviews", icon: CalendarDays },
  { id: "learning", label: "Learning", icon: BookOpen },
  { id: "system", label: "System", icon: Settings },
];

const categoryDetails = {
  jobs: {
    label: "Opportunities",
    icon: BriefcaseBusiness,
    color: "text-blue-600",
    background: "bg-blue-500/10",
  },
  interview: {
    label: "Interviews",
    icon: CalendarDays,
    color: "text-violet-600",
    background: "bg-violet-500/10",
  },
  learning: {
    label: "Learning",
    icon: GraduationCap,
    color: "text-emerald-600",
    background: "bg-emerald-500/10",
  },
  system: {
    label: "System",
    icon: Settings,
    color: "text-amber-600",
    background: "bg-amber-500/10",
  },
};

function getRelativeTime(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Recently";

  const diff = Math.max(0, Date.now() - date.getTime());
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function NotificationItem({ notification, onRead, onDelete }) {
  const details =
    categoryDetails[notification.category] || categoryDetails.system;
  const Icon = details.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`group relative rounded-2xl border p-4 transition-all sm:p-5 ${
        notification.read
          ? "bg-card hover:border-primary/20"
          : "border-primary/20 bg-primary/[0.035] shadow-sm"
      }`}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${details.background} ${details.color}`}
        >
          <Icon size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold sm:text-base">
              {notification.title}
            </h3>

            {!notification.read && (
              <span className="h-2 w-2 rounded-full bg-primary" />
            )}
          </div>

          <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
            {notification.message}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="rounded-full bg-muted px-2.5 py-1">
              {details.label}
            </span>

            <span className="flex items-center gap-1">
              <Clock3 size={12} />
              {getRelativeTime(notification.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {!notification.read && (
            <button
              type="button"
              title="Mark as read"
              onClick={() => onRead(notification.id)}
              className="rounded-lg p-2 text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
            >
              <Check size={17} />
            </button>
          )}

          <button
            type="button"
            title="Delete notification"
            onClick={() => onDelete(notification.id)}
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialNotifications;
    } catch {
      return initialNotifications;
    }
  });

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showDeleteAll, setShowDeleteAll] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  }, [notifications]);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const readCount = notifications.length - unreadCount;

  const filteredNotifications = useMemo(() => {
    return notifications
      .filter((item) => {
        if (activeFilter === "unread") return !item.read;
        if (activeFilter !== "all") return item.category === activeFilter;
        return true;
      })
      .filter((item) => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return true;

        return (
          item.title.toLowerCase().includes(query) ||
          item.message.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
  }, [notifications, activeFilter, searchQuery]);

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const deleteAllNotifications = () => {
    setNotifications([]);
    setShowDeleteAll(false);
  };

  const restoreDemoNotifications = () => {
    setNotifications(initialNotifications);
    setActiveFilter("all");
    setSearchQuery("");
  };

  const selectedCategory = categories.find(
    (category) => category.id === activeFilter
  );

  return (
    <div className="min-h-full space-y-6 pb-8">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BellRing size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Notifications
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Stay updated with your career journey.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="gap-2 rounded-xl"
          >
            <CheckCheck size={16} />
            Mark all as read
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDeleteAll(true)}
            disabled={notifications.length === 0}
            className="gap-2 rounded-xl text-destructive hover:text-destructive"
          >
            <Trash2 size={15} />
            Clear all
          </Button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Bell size={20} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total notifications</p>
              <p className="mt-1 text-2xl font-bold">{notifications.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
              <BellRing size={20} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Unread</p>
              <p className="mt-1 text-2xl font-bold">{unreadCount}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Read</p>
              <p className="mt-1 text-2xl font-bold">{readCount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* NOTIFICATION CENTER */}
      <Card className="overflow-hidden rounded-3xl">
        <div className="border-b p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold">Your activity updates</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage your CareerSakha notifications.
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search notifications..."
                className="h-10 w-full rounded-xl border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[230px_1fr]">
          {/* SIDEBAR FILTERS */}
          <aside className="border-b bg-muted/20 p-4 lg:border-b-0 lg:border-r">
            <div className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Filter size={14} />
              Filters
            </div>

            <div className="space-y-1">
              {categories.map((category) => {
                const Icon = category.icon;
                const active = activeFilter === category.id;

                const count =
                  category.id === "all"
                    ? notifications.length
                    : category.id === "unread"
                    ? unreadCount
                    : notifications.filter(
                        (item) => item.category === category.id
                      ).length;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveFilter(category.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-3 text-left text-sm transition ${
                      active
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Icon size={17} />
                      <span>{category.label}</span>
                    </span>

                    <span
                      className={`rounded-md px-2 py-0.5 text-xs ${
                        active ? "bg-primary/10" : "bg-muted"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* NOTIFICATION LIST */}
          <div className="min-w-0 p-4 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold">
                  {selectedCategory?.label || "Notifications"}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {filteredNotifications.length} notification
                  {filteredNotifications.length !== 1 ? "s" : ""}
                  {" "}found
                </p>
              </div>

              {activeFilter !== "all" && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setActiveFilter("all")}
                  className="gap-1 text-xs"
                >
                  Reset filter
                  <X size={14} />
                </Button>
              )}
            </div>

            <AnimatePresence mode="popLayout">
              {filteredNotifications.length > 0 ? (
                <div className="space-y-3">
                  {filteredNotifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onRead={markAsRead}
                      onDelete={deleteNotification}
                    />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    {searchQuery ? <Search size={27} /> : <Inbox size={28} />}
                  </div>

                  <h3 className="mt-5 font-bold">
                    {searchQuery
                      ? "No matching notifications"
                      : activeFilter === "unread"
                      ? "You're all caught up!"
                      : "No notifications here"}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                    {searchQuery
                      ? "Try another search term or clear your search."
                      : "When you receive updates about your career journey, they will appear here."}
                  </p>

                  {searchQuery && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSearchQuery("")}
                      className="mt-4 rounded-xl"
                    >
                      Clear search
                    </Button>
                  )}

                  {notifications.length === 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={restoreDemoNotifications}
                      className="mt-4 gap-2 rounded-xl"
                    >
                      <RotateCcw size={15} />
                      Restore demo notifications
                    </Button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Card>

      {/* INFORMATION */}
      <div className="flex items-start gap-3 rounded-2xl border bg-muted/20 p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-primary" />
        <div>
          <p className="text-sm font-semibold">About your notifications</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            This frontend version stores notification data in this browser.
            Live job alerts, interview reminders and server-side notifications
            will require backend integration.
          </p>
        </div>
      </div>

      {/* CLEAR ALL CONFIRMATION */}
      <AnimatePresence>
        {showDeleteAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-2xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <Trash2 size={20} />
              </div>

              <h3 className="mt-4 text-lg font-bold">
                Clear all notifications?
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                This will remove all notifications stored in this browser.
                This action cannot be undone.
              </p>

              <div className="mt-6 flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteAll(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={deleteAllNotifications}
                >
                  Clear all
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
