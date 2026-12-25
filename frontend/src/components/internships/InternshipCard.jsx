
import { useEffect, useState } from "react";

import {
  MapPin,
  IndianRupee,
  Clock3,
  Heart,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Building2,
  GraduationCap,
  Laptop,
  CalendarDays,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import toast from "react-hot-toast";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import InternshipDetailsDialog from "./InternshipDetailsDialog";

const STORAGE_KEY = "savedInternships";

const readSavedInternships = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const getLocationText = (location) => {
  if (typeof location === "string") return location;

  if (location && typeof location === "object") {
    return (
      location.city ||
      location.name ||
      location.address ||
      [location.city, location.state].filter(Boolean).join(", ") ||
      "Location not specified"
    );
  }

  return "Location not specified";
};

const getVerificationStatus = (internship) => {
  const status = String(
    internship.verificationStatus ||
      internship.status ||
      "pending"
  ).toLowerCase();

  if (
    status.includes("expired") ||
    (internship.deadline &&
      new Date(internship.deadline).getTime() < Date.now())
  ) {
    return "expired";
  }

  if (
    status.includes("verified") &&
    !status.includes("unverified")
  ) {
    return "verified";
  }

  return "pending";
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Not specified";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getWorkMode = (internship) => {
  const mode = String(
    internship.workMode ||
      internship.workType ||
      internship.mode ||
      ""
  ).toLowerCase();

  if (
    mode.includes("remote") ||
    mode.includes("work from home") ||
    mode === "wfh"
  ) {
    return "Remote";
  }

  if (mode.includes("hybrid")) return "Hybrid";

  if (
    mode.includes("onsite") ||
    mode.includes("on-site") ||
    mode.includes("office")
  ) {
    return "On-site";
  }

  return "Not specified";
};

const InternshipCard = ({ internship }) => {
  const [open, setOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const [saved, setSaved] = useState(() => {
    return readSavedInternships().some(
      (item) => item.id === internship.id
    );
  });

  const verificationStatus = getVerificationStatus(internship);

  const locationText = getLocationText(internship.location);

  const workMode = getWorkMode(internship);

  const applyUrl =
    internship.applicationUrl ||
    internship.applyLink ||
    "";

  const sourceUrl = internship.sourceUrl || applyUrl;

  const isPreview = internship.listingType === "preview";

  const isExpired = verificationStatus === "expired";

  // Keep save state synchronized across internship components.

  useEffect(() => {
    const syncSavedStatus = () => {
      const latestSaved = readSavedInternships();

      setSaved(
        latestSaved.some((item) => item.id === internship.id)
      );
    };

    window.addEventListener(
      "savedInternshipsUpdated",
      syncSavedStatus
    );

    window.addEventListener("storage", syncSavedStatus);

    return () => {
      window.removeEventListener(
        "savedInternshipsUpdated",
        syncSavedStatus
      );

      window.removeEventListener("storage", syncSavedStatus);
    };
  }, [internship.id]);

  // Save / Unsave internship.

  const handleSaveInternship = (event) => {
    event?.stopPropagation();

    try {
      const savedInternships = readSavedInternships();

      const alreadySaved = savedInternships.some(
        (item) => item.id === internship.id
      );

      let updatedInternships;

      if (alreadySaved) {
        updatedInternships = savedInternships.filter(
          (item) => item.id !== internship.id
        );

        toast.success("Internship removed from saved list.");
      } else {
        updatedInternships = [
          ...savedInternships,
          internship,
        ];

        toast.success("Internship saved successfully ❤️");
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedInternships)
      );

      setSaved(!alreadySaved);

      window.dispatchEvent(
        new Event("savedInternshipsUpdated")
      );
    } catch (error) {
      console.error("Error saving internship:", error);

      toast.error("Unable to save internship.");
    }
  };

  const stopCardClick = (event) => {
    event.stopPropagation();
  };

  return (
    <>
      <Card
        onClick={() => setOpen(true)}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl"
      >
        {/* TOP ACCENT */}

        <div className="h-1 w-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 opacity-70 transition-opacity group-hover:opacity-100" />

        <CardContent className="flex flex-1 flex-col p-5 sm:p-6">

          {/* HEADER */}

          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">

              {/* COMPANY LOGO */}

              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white shadow-sm">
                {internship.logo && !logoError ? (
                  <img
                    src={internship.logo}
                    alt={`${internship.company || "Company"} logo`}
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain p-2"
                  />
                ) : (
                  <Building2 className="h-7 w-7 text-slate-500" />
                )}
              </div>

              {/* COMPANY DETAILS */}

              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold transition-colors group-hover:text-primary">
                  {internship.role || "Internship Role"}
                </h2>

                <p className="mt-1 flex items-center gap-1 truncate text-sm text-muted-foreground">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  {internship.company || "Company not specified"}
                </p>
              </div>
            </div>

            {/* SAVE HEART */}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleSaveInternship}
              className="shrink-0 rounded-full hover:bg-rose-500/10"
              aria-label={
                saved
                  ? "Remove saved internship"
                  : "Save internship"
              }
            >
              <Heart
                className={`h-5 w-5 transition-colors ${
                  saved
                    ? "fill-rose-500 text-rose-500"
                    : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>

          {/* BADGES */}

          <div className="mt-5 flex flex-wrap gap-2">
            {internship.featured && (
              <Badge className="gap-1 bg-violet-600 text-white hover:bg-violet-700">
                <Sparkles className="h-3 w-3" />
                Featured
              </Badge>
            )}

            <Badge variant="secondary">
              {internship.type || "Internship"}
            </Badge>

            <Badge
              variant="outline"
              className={
                verificationStatus === "verified"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
                  : verificationStatus === "expired"
                  ? "border-red-500/30 bg-red-500/10 text-red-600"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-600"
              }
            >
              {verificationStatus === "verified" ? (
                <ShieldCheck className="mr-1 h-3 w-3" />
              ) : (
                <AlertCircle className="mr-1 h-3 w-3" />
              )}

              {verificationStatus === "verified"
                ? "Verified"
                : verificationStatus === "expired"
                ? "Expired"
                : "Verification Pending"}
            </Badge>
          </div>

          {/* MAIN INFORMATION */}

          <div className="mt-5 grid grid-cols-2 gap-3">

            <div className="rounded-xl bg-muted/50 p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Location
              </div>

              <p className="mt-1 line-clamp-1 text-sm font-semibold">
                {locationText}
              </p>
            </div>

            <div className="rounded-xl bg-muted/50 p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <IndianRupee className="h-4 w-4" />
                Stipend
              </div>

              <p className="mt-1 line-clamp-1 text-sm font-semibold">
                {internship.stipend || "Not disclosed"}
              </p>
            </div>

            <div className="rounded-xl bg-muted/50 p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock3 className="h-4 w-4" />
                Duration
              </div>

              <p className="mt-1 line-clamp-1 text-sm font-semibold">
                {internship.duration || "Not specified"}
              </p>
            </div>

            <div className="rounded-xl bg-muted/50 p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Laptop className="h-4 w-4" />
                Work Mode
              </div>

              <p className="mt-1 line-clamp-1 text-sm font-semibold">
                {workMode}
              </p>
            </div>
          </div>

          {/* ELIGIBILITY */}

          {internship.eligibility && (
            <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0" />

              <p className="line-clamp-2">
                <span className="font-medium text-foreground">
                  Eligibility:
                </span>{" "}
                {internship.eligibility}
              </p>
            </div>
          )}

          {/* SKILLS */}

          {Array.isArray(internship.skills) &&
            internship.skills.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Skills you'll explore
                </p>

                <div className="flex flex-wrap gap-2">
                  {internship.skills.slice(0, 4).map((skill, index) => (
                    <Badge
                      key={`${skill}-${index}`}
                      variant="secondary"
                      className="rounded-lg px-2.5 py-1 text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}

                  {internship.skills.length > 4 && (
                    <Badge variant="outline">
                      +{internship.skills.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>
            )}

          {/* DESCRIPTION */}

          <p className="mt-5 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {internship.description ||
              "Explore this internship opportunity and review the official details."}
          </p>

          {/* PREVIEW NOTICE */}

          {isPreview && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />

              <p className="text-xs leading-5 text-muted-foreground">
                Company role preview. This is not confirmation of an
                active vacancy. Check the official careers page.
              </p>
            </div>
          )}

          {/* DEADLINE / LAST VERIFIED */}

          <div className="mt-4 space-y-2 border-t pt-4 text-xs text-muted-foreground">
            {internship.deadline && (
              <div className="flex items-center gap-2">
                <CalendarDays className="h-3.5 w-3.5" />
                Deadline: {formatDate(internship.deadline)}
              </div>
            )}

            {internship.lastVerifiedAt && (
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5" />
                Last verified: {formatDate(internship.lastVerifiedAt)}
              </div>
            )}
          </div>

          {/* ACTIONS */}

          <div className="mt-auto flex items-center gap-3 pt-6">

            <Button
              type="button"
              variant={saved ? "default" : "outline"}
              onClick={handleSaveInternship}
              className="flex-1 rounded-xl"
            >
              <Heart
                className={`mr-2 h-4 w-4 ${
                  saved ? "fill-current" : ""
                }`}
              />

              {saved ? "Saved" : "Save"}
            </Button>

            <Button
              type="button"
              onClick={(event) => {
                stopCardClick(event);
                setOpen(true);
              }}
              className="flex-1 rounded-xl"
            >
              View Details
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* OFFICIAL SOURCE */}

          {sourceUrl && !isExpired && (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={stopCardClick}
              className="mt-3 inline-flex items-center justify-center gap-2 text-xs font-medium text-primary hover:underline"
            >
              Official Source / Careers Page
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {isExpired && (
            <p className="mt-3 text-center text-xs font-medium text-red-500">
              This listing is expired. Application link is disabled.
            </p>
          )}
        </CardContent>
      </Card>

      {/* DETAILS DIALOG */}

      <InternshipDetailsDialog
        open={open}
        onOpenChange={setOpen}
        internship={internship}
      />
    </>
  );
};

export default InternshipCard;
