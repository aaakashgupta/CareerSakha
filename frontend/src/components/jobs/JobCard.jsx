
import { useState } from "react";
import {
  MapPin,
  IndianRupee,
  Briefcase,
  Heart,
  ExternalLink,
  Clock3,
  ShieldCheck,
  AlertCircle,
  CalendarDays,
  Building2,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import JobDetailsDialog from "./JobDetailsDialog";

const SAVED_JOBS_KEY = "savedJobs";

const readSavedJobs = () => {
  try {
    const savedJobs = JSON.parse(
      localStorage.getItem(SAVED_JOBS_KEY) || "[]"
    );

    return Array.isArray(savedJobs) ? savedJobs : [];
  } catch {
    return [];
  }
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

    case "verification pending":
    case "pending":
    default:
      return {
        label: "Verification Pending",
        icon: AlertCircle,
        className:
          "border-amber-200 bg-amber-50 text-amber-700",
      };
  }
};

const formatDate = (date) => {
  if (!date) return null;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return null;

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const JobCard = ({ job }) => {
  const [open, setOpen] = useState(false);

  const [saved, setSaved] = useState(() => {
    return readSavedJobs().some(
      (savedJob) => String(savedJob.id) === String(job.id)
    );
  });

  const applyUrl = job.applicationUrl || job.applyLink || "";
  const verification = getVerificationInfo(
    job.verificationStatus
  );

  const VerificationIcon = verification.icon;

  const skills = Array.isArray(job.skills) ? job.skills : [];

  const isPreview = job.listingType === "preview";

  const isExpired =
    String(job.verificationStatus || "").toLowerCase() ===
    "expired";

  const salary =
    job.salary && job.salary !== "Not disclosed"
      ? job.salary
      : "Not disclosed";

  const lastVerified = formatDate(job.lastVerifiedAt);
  const deadline = formatDate(job.deadline);

  const handleSaveJob = (event) => {
    event.stopPropagation();

    const savedJobs = readSavedJobs();

    if (saved) {
      const updatedJobs = savedJobs.filter(
        (savedJob) => String(savedJob.id) !== String(job.id)
      );

      localStorage.setItem(
        SAVED_JOBS_KEY,
        JSON.stringify(updatedJobs)
      );

      setSaved(false);
    } else {
      const updatedJobs = [...savedJobs, job];

      localStorage.setItem(
        SAVED_JOBS_KEY,
        JSON.stringify(updatedJobs)
      );

      setSaved(true);
    }
  };

  return (
    <>
      <Card
        onClick={() => setOpen(true)}
        className="group h-full cursor-pointer overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl"
      >
        <CardContent className="flex h-full flex-col p-5 sm:p-6">

          {/* Company Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white p-2">
                {job.logo ? (
                  <img
                    src={job.logo}
                    alt={`${job.company || "Company"} logo`}
                    className="h-full w-full object-contain"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.parentElement.textContent =
                        (job.company || "C").charAt(0).toUpperCase();
                    }}
                  />
                ) : (
                  <Building2 className="h-7 w-7 text-slate-500" />
                )}
              </div>

              <div className="min-w-0">
                <h2 className="line-clamp-2 text-base font-bold transition-colors group-hover:text-indigo-600 sm:text-lg">
                  {job.role || "Job Opportunity"}
                </h2>

                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {job.company || "Company not specified"}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={saved ? "Remove saved job" : "Save job"}
              onClick={handleSaveJob}
              className="shrink-0 rounded-full hover:bg-red-50"
            >
              <Heart
                className={`h-5 w-5 transition-all ${
                  saved
                    ? "fill-red-500 text-red-500"
                    : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>

          {/* Listing Status */}
          <div className="mt-5 flex flex-wrap items-center gap-2">

            <Badge
              variant="outline"
              className={verification.className}
            >
              <VerificationIcon className="mr-1 h-3.5 w-3.5" />
              {verification.label}
            </Badge>

            {isPreview && (
              <Badge
                variant="secondary"
                className="border-indigo-200 bg-indigo-50 text-indigo-700"
              >
                <Sparkles className="mr-1 h-3 w-3" />
                Preview Listing
              </Badge>
            )}

            {job.featured && (
              <Badge className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
                Featured
              </Badge>
            )}
          </div>

          {/* Job Details */}
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3 text-sm text-muted-foreground">

            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{job.location || "Location not specified"}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <IndianRupee className="h-4 w-4 shrink-0" />
              <span>{salary}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 shrink-0" />
              <span>{job.type || "Type not specified"}</span>
            </div>
          </div>

          {/* Experience and Work Mode */}
          <div className="mt-4 flex flex-wrap gap-2">

            <Badge variant="outline">
              {job.experience || "Experience not specified"}
            </Badge>

            {job.workMode &&
              job.workMode !== "unspecified" && (
                <Badge variant="outline">
                  {job.workMode}
                </Badge>
              )}
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Required Skills
              </p>

              <div className="flex flex-wrap gap-2">
                {skills.slice(0, 5).map((skill, index) => (
                  <Badge
                    key={`${skill}-${index}`}
                    variant="secondary"
                    className="rounded-lg font-medium"
                  >
                    {skill}
                  </Badge>
                ))}

                {skills.length > 5 && (
                  <Badge variant="outline">
                    +{skills.length - 5} more
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Verification Information */}
          <div className="mt-5 rounded-xl border border-border/70 bg-muted/30 p-3">

            {lastVerified ? (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Last verified: {lastVerified}
              </p>
            ) : (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Verification date not available
              </p>
            )}

            {deadline && (
              <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarDays className="h-4 w-4 shrink-0" />
                Deadline: {deadline}
              </p>
            )}
          </div>

          {/* Preview Notice */}
          {isPreview && (
            <p className="mt-3 text-xs leading-relaxed text-amber-700">
              This is an illustrative listing, not a confirmed active vacancy.
              Check the official company website for current openings.
            </p>
          )}

          {/* Buttons */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">

            <Button
              type="button"
              variant={saved ? "default" : "outline"}
              onClick={handleSaveJob}
              className="flex-1 sm:flex-none"
            >
              <Heart
                className={`mr-2 h-4 w-4 ${
                  saved ? "fill-current" : ""
                }`}
              />

              {saved ? "Saved" : "Save Job"}
            </Button>

            <Button
              type="button"
              disabled={!applyUrl || isExpired}
              onClick={(event) => {
                event.stopPropagation();

                if (applyUrl && !isExpired) {
                  window.open(
                    applyUrl,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }
              }}
              className="flex-1 sm:flex-none"
            >
              {isExpired ? "Expired" : "Official Careers"}

              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Job Details Dialog */}
      <JobDetailsDialog
        open={open}
        onOpenChange={setOpen}
        job={job}
      />
    </>
  );
};

export default JobCard;
