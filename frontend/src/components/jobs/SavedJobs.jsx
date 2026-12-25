
import { useCallback, useEffect, useState } from "react";
import {
  Heart,
  Trash2,
  MapPin,
  IndianRupee,
  Briefcase,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Clock3,
  Building2,
  Eye,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import JobDetailsDialog from "./JobDetailsDialog";

const SAVED_JOBS_KEY = "savedJobs";
const SAVED_JOBS_EVENT = "savedJobsUpdated";

const getSavedJobs = () => {
  try {
    const jobs = JSON.parse(
      localStorage.getItem(SAVED_JOBS_KEY) || "[]"
    );

    if (!Array.isArray(jobs)) return [];

    // Keep complete job objects only.
    return jobs.filter(
      (job) => job && typeof job === "object" && job.id != null
    );
  } catch {
    return [];
  }
};

const publishSavedJobsUpdate = (jobs) => {
  window.dispatchEvent(
    new CustomEvent(SAVED_JOBS_EVENT, {
      detail: jobs,
    })
  );
};

const getVerificationInfo = (status) => {
  switch (String(status || "pending").toLowerCase()) {
    case "verified":
      return {
        label: "Verified",
        icon: ShieldCheck,
        className:
          "border-emerald-200 bg-emerald-50 text-emerald-700",
      };

    case "expired":
      return {
        label: "Expired",
        icon: Clock3,
        className: "border-red-200 bg-red-50 text-red-700",
      };

    default:
      return {
        label: "Verification Pending",
        icon: AlertCircle,
        className:
          "border-amber-200 bg-amber-50 text-amber-700",
      };
  }
};

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState(getSavedJobs);
  const [selectedJob, setSelectedJob] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const syncSavedJobs = useCallback(() => {
    setSavedJobs(getSavedJobs());
  }, []);

  // Sync when JobsPage or another component changes saved jobs.
  useEffect(() => {
    window.addEventListener(SAVED_JOBS_EVENT, syncSavedJobs);
    window.addEventListener("storage", syncSavedJobs);

    syncSavedJobs();

    return () => {
      window.removeEventListener(SAVED_JOBS_EVENT, syncSavedJobs);
      window.removeEventListener("storage", syncSavedJobs);
    };
  }, [syncSavedJobs]);

  const refreshSavedJobs = () => {
    setRefreshing(true);
    syncSavedJobs();

    window.setTimeout(() => {
      setRefreshing(false);
    }, 300);
  };

  const removeJob = (jobId) => {
    const updatedJobs = savedJobs.filter(
      (job) => String(job.id) !== String(jobId)
    );

    try {
      localStorage.setItem(
        SAVED_JOBS_KEY,
        JSON.stringify(updatedJobs)
      );

      setSavedJobs(updatedJobs);
      publishSavedJobsUpdate(updatedJobs);

      if (
        selectedJob &&
        String(selectedJob.id) === String(jobId)
      ) {
        setDetailsOpen(false);
        setSelectedJob(null);
      }
    } catch (error) {
      console.error("Unable to remove saved job:", error);
    }
  };

  const openJobDetails = (job) => {
    setSelectedJob(job);
    setDetailsOpen(true);
  };

  const openApplication = (job) => {
    const url = job.applicationUrl || job.applyLink;

    const expired =
      String(job.verificationStatus || "").toLowerCase() ===
      "expired";

    if (!url || expired) return;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (savedJobs.length === 0) {
    return (
      <Card className="overflow-hidden rounded-2xl border border-dashed">
        <CardContent className="px-5 py-16 text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-rose-50">
            <Heart size={38} className="text-rose-500" />
          </div>

          <h2 className="text-xl font-bold">
            No Saved Jobs Yet
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Save interesting opportunities from the Jobs section.
            Your shortlisted jobs will appear here for easy access.
          </p>

          <div className="mt-6">
            <Badge variant="secondary">
              Your Personal Job Shortlist
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Your Saved Jobs
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {savedJobs.length} saved{" "}
              {savedJobs.length === 1
                ? "opportunity"
                : "opportunities"}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={refreshSavedJobs}
            disabled={refreshing}
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${
                refreshing ? "animate-spin" : ""
              }`}
            />
            Refresh
          </Button>
        </div>

        {/* Saved Jobs Grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {savedJobs.map((job) => {
            const verification = getVerificationInfo(
              job.verificationStatus
            );

            const VerificationIcon = verification.icon;
            const applyUrl = job.applicationUrl || job.applyLink;

            const isExpired =
              String(job.verificationStatus || "").toLowerCase() ===
                "expired" ||
              (job.deadline &&
                !Number.isNaN(new Date(job.deadline).getTime()) &&
                new Date(job.deadline).setHours(23, 59, 59, 999) <
                  Date.now());

            const isPreview = job.listingType === "preview";

            const skills = Array.isArray(job.skills)
              ? job.skills
              : [];

            const salary =
              job.salary && job.salary !== "Not disclosed"
                ? job.salary
                : "Not disclosed";

            return (
              <Card
                key={job.id}
                className="group overflow-hidden rounded-2xl border border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl"
              >
                <CardContent className="flex h-full flex-col p-5">
                  {/* Company Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white p-2">
                        {job.logo ? (
                          <img
                            src={job.logo}
                            alt={`${job.company || "Company"} logo`}
                            className="h-full w-full object-contain"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                              event.currentTarget.parentElement.textContent =
                                (job.company || "C")
                                  .charAt(0)
                                  .toUpperCase();
                            }}
                          />
                        ) : (
                          <Building2 className="h-6 w-6 text-slate-500" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="line-clamp-2 font-bold transition-colors group-hover:text-indigo-600">
                          {job.role || job.title || "Job Opportunity"}
                        </h3>

                        <p className="mt-1 truncate text-sm text-muted-foreground">
                          {job.company || "Company not specified"}
                        </p>
                      </div>
                    </div>

                    <Badge
                      variant="secondary"
                      className="shrink-0 bg-rose-50 text-rose-600"
                    >
                      <Heart className="mr-1 h-3 w-3 fill-current" />
                      Saved
                    </Badge>
                  </div>

                  {/* Status */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className={verification.className}
                    >
                      <VerificationIcon className="mr-1 h-3.5 w-3.5" />
                      {isExpired ? "Expired" : verification.label}
                    </Badge>

                    {isPreview && (
                      <Badge
                        variant="secondary"
                        className="bg-indigo-50 text-indigo-700"
                      >
                        <Sparkles className="mr-1 h-3 w-3" />
                        Preview
                      </Badge>
                    )}
                  </div>

                  {/* Details */}
                  <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>
                        {typeof job.location === "string"
                          ? job.location
                          : job.location?.city ||
                            job.location?.name ||
                            "Location not specified"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <IndianRupee className="h-4 w-4 shrink-0" />
                      <span>{salary}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 shrink-0" />
                      <span>
                        {job.type || job.jobType || "Job type not specified"}
                      </span>
                    </div>
                  </div>

                  {/* Skills */}
                  {skills.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {skills.slice(0, 4).map((skill, index) => (
                        <Badge
                          key={`${job.id}-${skill}-${index}`}
                          variant="secondary"
                        >
                          {skill}
                        </Badge>
                      ))}

                      {skills.length > 4 && (
                        <Badge variant="outline">
                          +{skills.length - 4}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Preview Warning */}
                  {isPreview && (
                    <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                      Illustrative listing only. This is not a
                      confirmed active vacancy.
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openJobDetails(job)}
                      className="flex-1"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Details
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      disabled={!applyUrl || isExpired}
                      onClick={() => openApplication(job)}
                      className="flex-1"
                    >
                      {isExpired ? "Expired" : "Careers Page"}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Remove saved job"
                      onClick={() => removeJob(job.id)}
                      className="shrink-0 text-red-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Job Details Dialog */}
      <JobDetailsDialog
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        job={selectedJob}
      />
    </>
  );
};

export default SavedJobs;
