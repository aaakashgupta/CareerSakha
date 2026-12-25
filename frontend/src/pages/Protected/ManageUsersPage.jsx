
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Users,
  UserRound,
  ShieldCheck,
  GraduationCap,
  Filter,
  RefreshCw,
  Eye,
  Mail,
  MapPin,
  CalendarDays,
  AlertCircle,
  UserCheck,
  UserX,
  X,
  ArrowLeft,
  Download,
  MoreHorizontal,
} from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function ManageUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Backend integration will populate this list.
  const [users] = useState([]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        user.name?.toLowerCase().includes(searchText) ||
        user.email?.toLowerCase().includes(searchText);

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "all" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const statistics = useMemo(() => ({
    total: users.length,
    students: users.filter((user) => user.role === "student").length,
    admins: users.filter((user) => user.role === "admin").length,
    active: users.filter((user) => user.status === "active").length,
    suspended: users.filter((user) => user.status === "suspended").length,
  }), [users]);

  const handleRefresh = async () => {
    setRefreshing(true);

    // TODO: Fetch registered users from the backend API.
    await new Promise((resolve) => setTimeout(resolve, 400));

    setRefreshing(false);
    toast("User API integration is pending.", { icon: "ℹ️" });
  };

  const handleExport = () => {
    if (!users.length) {
      toast.error("There are no user records to export.");
      return;
    }

    const headers = ["Name", "Email", "Role", "Status"];
    const rows = users.map((user) => [
      user.name,
      user.email,
      user.role,
      user.status,
    ]);

    const csv = [
      headers,
      ...rows,
    ].map((row) =>
      row.map((value) =>
        `"${String(value ?? "").replace(/"/g, '""')}"`
      ).join(",")
    ).join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "careersakha-users.csv";
    link.click();

    URL.revokeObjectURL(url);
    toast.success("User report exported.");
  };

  const clearFilters = () => {
    setSearch("");
    setRoleFilter("all");
    setStatusFilter("all");
  };

  const statusStyles = {
    active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    suspended: "bg-rose-500/10 text-rose-600 border-rose-500/20",
  };

  const roleStyles = {
    admin: "bg-violet-500/10 text-violet-600",
    student: "bg-primary/10 text-primary",
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7 pb-12">

      {/* HEADER */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              ADMIN CONTROLS
            </span>

            <span className="text-xs text-muted-foreground">
              User Administration
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Manage Users
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Manage registered students, review profiles, monitor account
            status and organize user access across CareerSakha.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
            className="gap-2 rounded-xl"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </Button>

          <Button
            variant="outline"
            onClick={handleExport}
            className="gap-2 rounded-xl"
          >
            <Download size={15} />
            Export CSV
          </Button>
        </div>
      </div>

      {/* BACKEND NOTICE */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
        <AlertCircle
          size={19}
          className="mt-0.5 shrink-0 text-amber-600"
        />

        <div>
          <p className="text-sm font-semibold">
            User database connection pending
          </p>

          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            This interface is ready for integration. Registered users,
            account actions and profile information will appear after
            connecting the backend user-management APIs.
          </p>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <Users size={21} />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Total Users
              </p>
              <p className="text-2xl font-bold">{statistics.total}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600">
              <GraduationCap size={21} />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Students
              </p>
              <p className="text-2xl font-bold">{statistics.students}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-violet-500/10 p-3 text-violet-600">
              <ShieldCheck size={21} />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Admins
              </p>
              <p className="text-2xl font-bold">{statistics.admins}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-rose-500/10 p-3 text-rose-600">
              <UserX size={21} />
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Suspended Accounts
              </p>
              <p className="text-2xl font-bold">{statistics.suspended}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SEARCH AND FILTERS */}
      <Card className="rounded-2xl">
        <CardContent className="space-y-4 p-5">
          <div className="flex items-center gap-2">
            <Filter size={17} className="text-primary" />
            <h2 className="font-semibold">Search and Filters</h2>
          </div>

          <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr]">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by student name or email..."
                className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            >
              <option value="all">All Roles</option>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            >
              <option value="all">All Account Statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>
              Showing {filteredUsers.length} of {users.length} users
            </span>

            {(search || roleFilter !== "all" || statusFilter !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-semibold text-primary hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* USERS TABLE */}
      <Card className="overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <div>
            <h2 className="text-lg font-bold">Registered Users</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Student and administrator account directory.
            </p>
          </div>

          <span className="rounded-full border bg-muted/40 px-3 py-1 text-xs font-semibold">
            {filteredUsers.length} Records
          </span>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-14 text-center">
            <div className="rounded-2xl bg-primary/10 p-4 text-primary">
              <Users size={30} />
            </div>

            <h3 className="mt-5 text-lg font-bold">
              {users.length === 0
                ? "No User Records Available"
                : "No Matching Users"}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              {users.length === 0
                ? "User records will appear here once the backend user-management API is connected."
                : "Try another search term or clear the selected filters."}
            </p>

            {users.length > 0 && (
              <Button
                variant="outline"
                onClick={clearFilters}
                className="mt-5 rounded-xl"
              >
                Clear Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-muted/40">
                <tr className="text-xs text-muted-foreground">
                  <th className="px-5 py-4 font-semibold">USER</th>
                  <th className="px-5 py-4 font-semibold">ROLE</th>
                  <th className="px-5 py-4 font-semibold">STATUS</th>
                  <th className="px-5 py-4 font-semibold">JOINED</th>
                  <th className="px-5 py-4 text-right font-semibold">ACTION</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="transition hover:bg-muted/20">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary">
                          {user.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                        <div>
                          <p className="text-sm font-semibold">{user.name}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleStyles[user.role] || "bg-muted"}`}>
                        {user.role}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${statusStyles[user.status] || "bg-muted"}`}>
                        {user.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-xs text-muted-foreground">
                      {user.createdAt || "—"}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedUser(user)}
                      >
                        <Eye size={14} />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* USER DETAILS */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedUser(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border bg-background p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  User Profile
                </span>
                <h2 className="mt-2 text-xl font-bold">
                  {selectedUser.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-xl p-2 hover:bg-muted"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 rounded-xl border p-3">
                <Mail size={18} className="text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium">{selectedUser.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border p-3">
                <ShieldCheck size={18} className="text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Role</p>
                  <p className="text-sm font-medium capitalize">
                    {selectedUser.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border p-3">
                <UserCheck size={18} className="text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Account Status</p>
                  <p className="text-sm font-medium capitalize">
                    {selectedUser.status}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border p-3">
                <CalendarDays size={18} className="text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Joined</p>
                  <p className="text-sm font-medium">
                    {selectedUser.createdAt || "Not available"}
                  </p>
                </div>
              </div>

              {selectedUser.city && (
                <div className="flex items-center gap-3 rounded-xl border p-3">
                  <MapPin size={18} className="text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium">{selectedUser.city}</p>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              Profile editing and account actions will be enabled after
              connecting the authorized admin APIs.
            </p>

            <Button
              variant="outline"
              className="mt-5 w-full rounded-xl"
              onClick={() => setSelectedUser(null)}
            >
              Close Profile
            </Button>
          </motion.div>
        </div>
      )}

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/20 p-4">
        <div>
          <p className="text-sm font-semibold">CareerSakha Administration</p>
          <p className="mt-1 text-xs text-muted-foreground">
            User management controls will be activated with backend integration.
          </p>
        </div>

        <Button asChild variant="outline" className="gap-2 rounded-xl">
          <Link to="/dashboard/admin">
            <ArrowLeft size={15} />
            Admin Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default ManageUsersPage;
