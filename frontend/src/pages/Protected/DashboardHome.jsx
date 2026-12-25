
import React, { useCallback, useEffect, useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import {
  Trophy,
  Activity,
  Clock,
  Target,
  Star,
  Award,
  Zap,
  BookOpen,
  Sparkles,
  RefreshCw,
  AlertCircle,
  PlayCircle,
  HelpCircle,
  Users,
  ClipboardCheck,
  GraduationCap,
  FileText,
  BriefcaseBusiness,
  CalendarCheck,
  Map,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getDashboardStats,
  getGlobalLeaderboard,
} from "../../services/dashboard.service";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

const EMPTY_STATS = {
  totalAttempts: 0,
  highestScore: 0,
  averageScore: 0,
  averageTimeTaken: 0,
};

const QUICK_ACCESS = [
  {
    title: "Career Assessment",
    description: "Discover your interests and career direction.",
    icon: ClipboardCheck,
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    path: "/dashboard/career-assessment",
    action: "Start assessment",
  },
  {
    title: "Quiz Center",
    description: "Practice technical and aptitude questions.",
    icon: GraduationCap,
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    path: "/dashboard/quiz",
    action: "Start practicing",
  },
  {
    title: "Weekly Checkpoint",
    description: "Test your weekly preparation progress.",
    icon: CalendarCheck,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    path: "/dashboard/weekly-checkpoint",
    action: "Take checkpoint",
  },
  {
    title: "Learning Roadmap",
    description: "Follow your career preparation roadmap.",
    icon: Map,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    path: "/dashboard/roadmap",
    action: "View roadmap",
  },
  {
    title: "Resume Center",
    description: "Build and analyze your professional resume.",
    icon: FileText,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    path: "/dashboard/resume-builder",
    action: "Build resume",
  },
  {
    title: "Jobs & Internships",
    description: "Explore career opportunities and internships.",
    icon: BriefcaseBusiness,
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    path: "/dashboard/jobs",
    action: "Explore opportunities",
  },

  {
    title: "Quiz Arena",
    description: "Explore company challenges and student competitions.",
    icon: Trophy,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    path: "/dashboard/company-challenges",
    action: "Explore competitions",
  },

];

function DashboardHome() {
  const { user } = useAuthContext();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [statsError, setStatsError] = useState("");
  const [leaderboardError, setLeaderboardError] = useState("");

  const [stats, setStats] = useState(EMPTY_STATS);
  const [recentActivity, setRecentActivity] = useState([]);
  const [categoryPerformance, setCategoryPerformance] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  const fetchData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setStatsError("");
    setLeaderboardError("");

    const [statsResult, leaderboardResult] = await Promise.allSettled([
      getDashboardStats(),
      getGlobalLeaderboard(),
    ]);

    if (statsResult.status === "fulfilled") {
      const response = statsResult.value;

      if (response?.status === "success") {
        const data = response.data || {};

        setStats({
          totalAttempts: Number(data.stats?.totalAttempts || 0),
          highestScore: Number(data.stats?.highestScore || 0),
          averageScore: Number(data.stats?.averageScore || 0),
          averageTimeTaken: Number(data.stats?.averageTimeTaken || 0),
        });

        setRecentActivity(
          Array.isArray(data.recentActivity)
            ? data.recentActivity
            : []
        );

        setCategoryPerformance(
          Array.isArray(data.categoryPerformance)
            ? data.categoryPerformance
            : []
        );
      } else {
        setStatsError("Dashboard data could not be loaded.");
      }
    } else {
      console.error("Dashboard Stats Error:", statsResult.reason);
      setStatsError("Unable to load your progress. Please try again.");
    }

    if (leaderboardResult.status === "fulfilled") {
      const response = leaderboardResult.value;

      if (response?.status === "success") {
        setLeaderboard(
          Array.isArray(response.data?.leaderboard)
            ? response.data.leaderboard
            : []
        );
      } else {
        setLeaderboardError("Leaderboard data is unavailable.");
      }
    } else {
      console.error("Leaderboard Error:", leaderboardResult.reason);
      setLeaderboardError("Unable to load leaderboard.");
    }

    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const getScoreBadgeColor = (score) => {
    if (score >= 85)
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    if (score >= 70)
      return "bg-sky-500/10 text-sky-500 border-sky-500/20";
    if (score >= 50)
      return "bg-amber-500/10 text-amber-500 border-amber-500/20";

    return "bg-rose-500/10 text-rose-500 border-rose-500/20";
  };

  const getScoreFeedback = (score) => {
    if (score >= 85) return "Outstanding";
    if (score >= 70) return "Good Progress";
    if (score >= 50) return "Average";
    return "Needs Improvement";
  };

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";

    return "Good evening";
  };

  const getFormattedDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getCurrentUserId = () =>
    String(user?._id || user?.id || "");

  const hasNoAttempts = stats.totalAttempts === 0;
  const currentUserId = getCurrentUserId();

  const currentUserRank = leaderboard.find((player) => {
    return (
      String(player.userId || "") === currentUserId ||
      (player.name && user?.name && player.name === user.name)
    );
  });

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-64 rounded-md" />
            <Skeleton className="h-4 w-80 rounded-md" />
          </div>
          <Skeleton className="h-10 w-36 rounded-md" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <Skeleton key={item} className="h-32 rounded-xl" />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          <Skeleton className="h-[350px] rounded-xl lg:col-span-4" />
          <Skeleton className="h-[350px] rounded-xl lg:col-span-3" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-indigo-400 dark:to-cyan-400">
              {getGreeting()}, {user?.name || "Achiever"}!
            </h1>
            <Sparkles className="h-5 w-5 text-indigo-500" />
          </div>

          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Track your learning progress and build your career
            readiness one step at a time.
          </p>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <Button
            variant="outline"
            onClick={() => fetchData(true)}
            disabled={refreshing}
            className="flex-1 md:flex-none"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${
                refreshing ? "animate-spin" : ""
              }`}
            />
            Refresh
          </Button>

          <Button
            onClick={() => navigate("/dashboard/quiz")}
            className="flex-1 md:flex-none bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-md"
          >
            <PlayCircle className="mr-2 h-4 w-4" />
            Start New Quiz
          </Button>
        </div>
      </div>

      {/* Error Message */}
      {statsError && (
        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-rose-500 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
              Dashboard data unavailable
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {statsError}
            </p>
          </div>
        </div>
      )}

      {/* New Student Welcome */}
      {hasNoAttempts && !statsError && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-500/5 to-violet-500/10 p-5 md:p-6"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-3 rounded-xl bg-indigo-500/10">
                <Sparkles className="h-6 w-6 text-indigo-500" />
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  Your career journey starts here!
                </h3>
                <p className="text-sm text-muted-foreground mt-1 max-w-xl">
                  You haven't completed any quizzes yet. Start your
                  first assessment to unlock your performance
                  analytics and learning insights.
                </p>
              </div>
            </div>

            <Button
              onClick={() => navigate("/dashboard/quiz")}
              className="bg-indigo-600 hover:bg-indigo-500 text-white shrink-0"
            >
              Take First Quiz
              <PlayCircle className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      )}

      {/* CareerSakha Quick Access */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Your Career Workspace
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Everything you need to prepare for your career in one place.
            </p>
          </div>

          <span className="text-xs text-indigo-500 font-semibold">
            DISCOVER · PREPARE · IMPROVE
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_ACCESS.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.path)}
                className="group text-left rounded-xl border border-border bg-card p-5 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`p-3 rounded-xl ${item.bg}`}>
                    <Icon className={`h-6 w-6 ${item.color}`} />
                  </div>

                  <span className="text-muted-foreground group-hover:text-indigo-500 transition-colors text-lg">
                    →
                  </span>
                </div>

                <h3 className="font-bold mt-4 text-base">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground mt-1 min-h-10">
                  {item.description}
                </p>

                <p className="text-xs font-semibold text-indigo-500 mt-4">
                  {item.action} →
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Actual Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        <Card className="relative overflow-hidden border border-border bg-card/50 hover:-translate-y-1 transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-indigo-500" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Completed Quizzes
            </CardDescription>
            <BookOpen className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold">
              {stats.totalAttempts}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Total completed attempts
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border border-border bg-card/50 hover:-translate-y-1 transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-emerald-500" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Average Quiz Score
            </CardDescription>
            <Target className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent className="flex justify-between items-center">
            <div>
              <div className="text-3xl font-extrabold">
                {stats.averageScore}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Average accuracy
              </p>
            </div>

            <div className="relative w-12 h-12">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  className="stroke-muted/40"
                  strokeWidth="4"
                  fill="transparent"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  className="stroke-emerald-500"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={125.6}
                  strokeDashoffset={
                    125.6 -
                    (125.6 * Math.min(stats.averageScore, 100)) / 100
                  }
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold">
                {stats.averageScore}%
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border border-border bg-card/50 hover:-translate-y-1 transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-amber-500" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Highest Score
            </CardDescription>
            <Trophy className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold">
              {stats.highestScore}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Your best quiz performance
            </p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border border-border bg-card/50 hover:-translate-y-1 transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-rose-500" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Average Time
            </CardDescription>
            <Clock className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-extrabold">
              {stats.averageTimeTaken}s
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Average time per quiz
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Performance and Leaderboard */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">

        {/* Category Performance */}
        <Card className="lg:col-span-4 border border-border bg-card/40">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Activity className="h-5 w-5 text-indigo-500" />
              Category Performance
            </CardTitle>
            <CardDescription className="text-xs">
              Your actual quiz accuracy by subject
            </CardDescription>
          </CardHeader>

          <CardContent className="min-h-[280px]">
            {categoryPerformance.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[240px] text-center border border-dashed rounded-xl p-6">
                <HelpCircle className="h-10 w-10 text-muted-foreground/50 mb-3" />
                <p className="text-sm font-semibold">
                  No category insights yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Complete quizzes to see your subject-wise
                  performance here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {categoryPerformance.map((category, index) => {
                  const score = Math.max(
                    0,
                    Math.min(Number(category.averageScore || 0), 100)
                  );

                  return (
                    <div
                      key={category.category || index}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center gap-3 text-sm">
                        <span className="font-medium flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                          {category.category || "Uncategorized"}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {category.attemptsCount} attempts ·{" "}
                          <strong className="text-foreground">
                            {score}% avg
                          </strong>
                        </span>
                      </div>

                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <motion.div
                          className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${score}%` }}
                          transition={{
                            duration: 0.8,
                            delay: index * 0.1,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}

                {categoryPerformance.length > 0 && (
                  <div className="border border-border rounded-lg p-3 bg-muted/20 mt-4">
                    <p className="text-xs text-muted-foreground">
                      Your strongest category
                    </p>
                    <p className="text-sm font-bold mt-1">
                      {
                        [...categoryPerformance].sort(
                          (a, b) =>
                            Number(b.averageScore || 0) -
                            Number(a.averageScore || 0)
                        )[0]?.category
                      }
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Global Leaderboard */}
        <Card className="lg:col-span-3 border border-border bg-card/40">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Global Leaderboard
            </CardTitle>
            <CardDescription className="text-xs">
              Top quiz performers
            </CardDescription>
          </CardHeader>

          <CardContent>
            {leaderboardError ? (
              <div className="text-center py-10">
                <AlertCircle className="h-8 w-8 mx-auto text-rose-500 mb-2" />
                <p className="text-sm text-muted-foreground">
                  {leaderboardError}
                </p>
              </div>
            ) : leaderboard.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-center py-10">
                <Users className="h-10 w-10 text-muted-foreground/50 mb-3" />
                <p className="text-sm font-semibold">
                  No rankings available yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Rankings will appear as students complete quizzes.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {leaderboard.slice(0, 5).map((player, index) => {
                  const isCurrentUser =
                    String(player.userId || "") === currentUserId;

                  return (
                    <div
                      key={player.userId || index}
                      className={`flex items-center justify-between gap-2 p-3 rounded-lg border ${
                        isCurrentUser
                          ? "bg-indigo-500/10 border-indigo-500/30"
                          : "bg-muted/30 border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0 ${
                            player.rank === 1
                              ? "bg-amber-500 text-white"
                              : player.rank === 2
                              ? "bg-slate-300 text-slate-800"
                              : player.rank === 3
                              ? "bg-amber-700 text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {player.rank || index + 1}
                        </span>

                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {player.name || "Student"}
                            {isCurrentUser && (
                              <span className="ml-2 text-[10px] text-indigo-500">
                                You
                              </span>
                            )}
                          </p>
                          <p className="text-[10px] text-muted-foreground">
                            {player.quizzesSolved || 0} quizzes solved
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-bold font-mono shrink-0">
                        {player.totalScore || 0} pts
                      </span>
                    </div>
                  );
                })}

                {currentUserRank && (
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground text-center">
                      Your global rank:{" "}
                      <strong className="text-indigo-500">
                        #{currentUserRank.rank}
                      </strong>
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity and Achievements */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">

        {/* Recent Activity */}
        <Card className="lg:col-span-4 border border-border bg-card/40">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-indigo-500" />
              Recent Activities
            </CardTitle>
            <CardDescription className="text-xs">
              Your last completed quiz attempts
            </CardDescription>
          </CardHeader>

          <CardContent className="min-h-[280px] max-h-[350px] overflow-y-auto">
            {recentActivity.length === 0 ? (
              <div className="flex flex-col items-center justify-center min-h-[240px] text-center">
                <BookOpen className="h-10 w-10 text-muted-foreground/40 mb-3" />
                <p className="text-sm font-semibold">
                  No recent activity
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your completed quizzes will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentActivity.map((attempt) => (
                  <div
                    key={attempt._id}
                    className="p-3 rounded-lg border border-border hover:bg-muted/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                  >
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold line-clamp-1">
                        {attempt.quiz?.title || "Quiz"}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span className="bg-muted px-2 py-0.5 rounded text-[10px] uppercase font-semibold">
                          {attempt.quiz?.category?.name || "General"}
                        </span>
                        <span>•</span>
                        <span>
                          {getFormattedDate(attempt.completedAt)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <div className="text-right">
                        <span className="text-sm font-bold font-mono block">
                          {Number(attempt.score || 0)}%
                        </span>
                        <span className="text-[10px] text-muted-foreground block">
                          {Number(attempt.timeTaken || 0)}s
                        </span>
                      </div>

                      <span
                        className={`text-[10px] px-2.5 py-1 rounded-full border font-semibold ${getScoreBadgeColor(
                          Number(attempt.score || 0)
                        )}`}
                      >
                        {getScoreFeedback(Number(attempt.score || 0))}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="lg:col-span-3 border border-border bg-card/40">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Star className="h-5 w-5 text-indigo-500" />
              Achievements
            </CardTitle>
            <CardDescription className="text-xs">
              Milestones based on your actual performance
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">

            <div
              className={`p-3 rounded-lg border flex gap-3 items-center ${
                stats.totalAttempts >= 1
                  ? "bg-indigo-500/5 border-indigo-500/20"
                  : "bg-muted/20 border-border opacity-60"
              }`}
            >
              <div className="p-2 rounded-full bg-indigo-500/10 text-indigo-500">
                <Zap size={18} />
              </div>
              <div>
                <h4 className="text-sm font-semibold">First Steps</h4>
                <p className="text-xs text-muted-foreground">
                  Complete your first quiz.
                </p>
              </div>
              {stats.totalAttempts >= 1 && (
                <span className="ml-auto text-xs text-emerald-500 font-semibold">
                  Unlocked
                </span>
              )}
            </div>

            <div
              className={`p-3 rounded-lg border flex gap-3 items-center ${
                stats.highestScore >= 90
                  ? "bg-amber-500/5 border-amber-500/20"
                  : "bg-muted/20 border-border opacity-60"
              }`}
            >
              <div className="p-2 rounded-full bg-amber-500/10 text-amber-500">
                <Trophy size={18} />
              </div>
              <div>
                <h4 className="text-sm font-semibold">High Achiever</h4>
                <p className="text-xs text-muted-foreground">
                  Score 90% or above in a quiz.
                </p>
              </div>
              {stats.highestScore >= 90 && (
                <span className="ml-auto text-xs text-emerald-500 font-semibold">
                  Unlocked
                </span>
              )}
            </div>

            <div
              className={`p-3 rounded-lg border flex gap-3 items-center ${
                stats.totalAttempts >= 10
                  ? "bg-emerald-500/5 border-emerald-500/20"
                  : "bg-muted/20 border-border opacity-60"
              }`}
            >
              <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-500">
                <Award size={18} />
              </div>
              <div>
                <h4 className="text-sm font-semibold">Quiz Master</h4>
                <p className="text-xs text-muted-foreground">
                  Complete 10 quizzes.
                </p>
              </div>
              {stats.totalAttempts >= 10 && (
                <span className="ml-auto text-xs text-emerald-500 font-semibold">
                  Unlocked
                </span>
              )}
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default DashboardHome;
