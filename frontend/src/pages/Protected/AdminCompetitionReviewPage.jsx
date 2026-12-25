
import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Building2,
  CalendarDays,
  MapPin,
  ExternalLink,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

const STORAGE_KEY = "careerSakhaOrganizerCompetitions";

export default function AdminCompetitionReviewPage() {
  const [competitions, setCompetitions] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Pending Review");
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");

  const loadCompetitions = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setCompetitions(Array.isArray(data) ? data : []);
    } catch {
      setCompetitions([]);
    }
  };

  useEffect(() => {
    loadCompetitions();
  }, []);

  const updateStatus = (id, status) => {
    const updated = competitions.map((item) =>
      item.id === id
        ? { ...item, status, reviewedAt: new Date().toISOString() }
        : item
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setCompetitions(updated);
    setSelected(null);
    setMessage(
      status === "Approved"
        ? "Competition approved successfully."
        : "Competition rejected."
    );
  };

  const filtered = competitions.filter((item) => {
    const matchesFilter = filter === "All" || item.status === filter;
    const query = search.toLowerCase();

    const matchesSearch =
      !query ||
      [item.title, item.organizer, item.category]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query));

    return matchesFilter && matchesSearch;
  });

  const pending = competitions.filter(
    (item) => item.status === "Pending Review"
  ).length;

  const approved = competitions.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejected = competitions.filter(
    (item) => item.status === "Rejected"
  ).length;

  const statusClass = (status) => {
    if (status === "Approved")
      return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
    if (status === "Rejected")
      return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";
    return "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400";
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 dark:bg-slate-950 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-indigo-600">
              <ShieldCheck size={20} />
              <span className="text-sm font-bold uppercase tracking-wider">
                Admin Control
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
              Competition Review
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Review organizer submissions before publishing them in Quiz Arena.
            </p>
          </div>

          <button
            onClick={loadCompetitions}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {message && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300">
            <span>{message}</span>
            <button onClick={() => setMessage("")} aria-label="Dismiss">
              <XCircle size={17} />
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Pending Review",
              value: pending,
              icon: Clock,
              color: "text-amber-600",
            },
            {
              label: "Approved",
              value: approved,
              icon: CheckCircle2,
              color: "text-green-600",
            },
            {
              label: "Rejected",
              value: rejected,
              icon: XCircle,
              color: "text-red-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className={`flex items-center gap-2 ${stat.color}`}>
                  <Icon size={19} />
                  <span className="text-sm font-semibold">{stat.label}</span>
                </div>
                <p className="mt-3 text-3xl font-black text-slate-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search competition or organizer..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          >
            <option>Pending Review</option>
            <option>Approved</option>
            <option>Rejected</option>
            <option>All</option>
          </select>
        </div>

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
              <AlertCircle size={35} className="mx-auto text-slate-400" />
              <h3 className="mt-3 font-bold text-slate-900 dark:text-white">
                No submissions found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try another filter or wait for organizer submissions.
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(item.status)}`}>
                        {item.status}
                      </span>
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                        {item.category || "Other"}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Building2 size={14} /> {item.organizer}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays size={14} /> Deadline: {item.registrationDeadline || "Not specified"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={14} /> {item.location || item.mode || "Not specified"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelected(item)}
                      className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Review Details
                    </button>

                    {item.status !== "Approved" && (
                      <button
                        onClick={() => updateStatus(item.id, "Approved")}
                        className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-700"
                      >
                        <CheckCircle2 size={16} /> Approve
                      </button>
                    )}

                    {item.status !== "Rejected" && (
                      <button
                        onClick={() => updateStatus(item.id, "Rejected")}
                        className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
                      >
                        <XCircle size={16} /> Reject
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
          Prototype notice: submissions and review status are stored in this
          browser's localStorage. This is not secure admin authorization and
          does not publish competitions to other users or devices. A backend
          with admin-only permissions is required before production.
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  {selected.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Submitted by {selected.organizer}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close details"
              >
                <XCircle size={21} />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="font-bold text-slate-500">Description</p>
                <p className="mt-1 whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                  {selected.description || "Not provided"}
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-500">Eligibility</p>
                <p className="mt-1 whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                  {selected.eligibility || "Not provided"}
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-500">Rules</p>
                <p className="mt-1 whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                  {selected.rules || "Not provided"}
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-500">Registration Link</p>
                {selected.registrationLink ? (
                  <a
                    href={selected.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 break-all text-indigo-600 hover:underline"
                  >
                    {selected.registrationLink} <ExternalLink size={14} />
                  </a>
                ) : (
                  <p className="mt-1 text-slate-500">Not provided</p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold dark:border-slate-700 dark:text-white"
              >
                Close
              </button>
              <button
                onClick={() => updateStatus(selected.id, "Rejected")}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white"
              >
                Reject
              </button>
              <button
                onClick={() => updateStatus(selected.id, "Approved")}
                className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white"
              >
                Approve Competition
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
