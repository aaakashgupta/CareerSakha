
import { useEffect, useState } from "react";

import {
  MapPin,
  Trophy,
  Clock3,
  CalendarDays,
  Heart,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Building2,
  Info,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import HackathonDetailsDialog from "./HackathonDetailsDialog";

const STORAGE_KEY = "savedHackathons";

const getSavedHackathons = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const getInitials = (company, initials) => {
  if (initials) return initials;

  if (!company) return "H";

  return company
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

const getEventStatus = (hackathon) => {
  const status = String(
    hackathon.verificationStatus || ""
  ).toLowerCase();

  if (status === "expired") return "expired";

  if (status !== "verified") return "pending";

  const deadline = hackathon.deadline || hackathon.endDate;

  if (deadline) {
    const deadlineDate = new Date(deadline);

    if (!Number.isNaN(deadlineDate.getTime())) {
      deadlineDate.setHours(23, 59, 59, 999);

      if (deadlineDate < new Date()) {
        return "expired";
      }
    }
  }

  return "verified";
};

const formatDate = (date) => {
  if (!date) return null;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const HackathonCard = ({ hackathon }) => {
  const [open, setOpen] = useState(false);

  const [saved, setSaved] = useState(() =>
    getSavedHackathons().some(
      (item) => String(item.id) === String(hackathon.id)
    )
  );

  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [hackathon.logo]);

  useEffect(() => {
    const syncSaved = () => {
      setSaved(
        getSavedHackathons().some(
          (item) => String(item.id) === String(hackathon.id)
        )
      );
    };

    window.addEventListener("savedHackathonsUpdated", syncSaved);
    window.addEventListener("storage", syncSaved);

    return () => {
      window.removeEventListener("savedHackathonsUpdated", syncSaved);
      window.removeEventListener("storage", syncSaved);
    };
  }, [hackathon.id]);

  const handleSaveHackathon = (event) => {
    event?.stopPropagation();

    const savedHackathons = getSavedHackathons();

    const alreadySaved = savedHackathons.some(
      (item) => String(item.id) === String(hackathon.id)
    );

    const updatedHackathons = alreadySaved
      ? savedHackathons.filter(
          (item) => String(item.id) !== String(hackathon.id)
        )
      : [...savedHackathons, hackathon];

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedHackathons)
      );

      setSaved(!alreadySaved);

      window.dispatchEvent(new Event("savedHackathonsUpdated"));
    } catch (error) {
      console.error("Error saving hackathon:", error);
    }
  };

  const eventStatus = getEventStatus(hackathon);

  const statusConfig = {
    verified: {
      label: "Verified",
      icon: ShieldCheck,
      className:
        "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400",
    },

    pending: {
      label: "Verification Pending",
      icon: AlertCircle,
      className:
        "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-400",
    },

    expired: {
      label: "Registration Closed",
      icon: AlertCircle,
      className:
        "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400",
    },
  };

  const StatusIcon = statusConfig[eventStatus].icon;

  const canRegister =
    eventStatus === "verified" &&
    Boolean(hackathon.registerLink);

  const initials = getInitials(
    hackathon.company,
    hackathon.initials
  );

  return (
    <>
      <Card
        onClick={() => setOpen(true)}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/70 via-violet-500/70 to-primary/30 opacity-0 transition-opacity group-hover:opacity-100" />

        <CardContent className="flex h-full flex-1 flex-col p-5 sm:p-6">

          {/* COMPANY AND TITLE */}

          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white shadow-sm">
                {!logoError && hackathon.logo ? (
                  <img
                    src={hackathon.logo}
                    alt={`${hackathon.company || "Company"} logo`}
                    loading="lazy"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain p-2"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 to-violet-500/10 text-lg font-extrabold tracking-tight text-primary">
                    {initials}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h2 className="line-clamp-2 text-lg font-bold transition-colors group-hover:text-primary">
                  {hackathon.title}
                </h2>

                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Building2 size={14} />
                  {hackathon.company || "Organizer not announced"}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleSaveHackathon}
              className="shrink-0 rounded-full hover:bg-red-50 dark:hover:bg-red-950/30"
              aria-label={saved ? "Remove saved hackathon" : "Save hackathon"}
            >
              <Heart
                className={`h-5 w-5 transition-colors ${
                  saved
                    ? "fill-red-500 text-red-500"
                    : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>

          {/* STATUS */}

          <div className="mt-4 flex flex-wrap gap-2">
            {hackathon.featured && (
              <Badge className="border border-primary/20 bg-primary/10 text-primary hover:bg-primary/10">
                ⭐ Featured
              </Badge>
            )}

            <Badge
              variant="outline"
              className={statusConfig[eventStatus].className}
            >
              <StatusIcon size={13} className="mr-1" />
              {statusConfig[eventStatus].label}
            </Badge>

            {hackathon.listingType === "preview" && (
              <Badge variant="secondary">
                Preview Listing
              </Badge>
            )}
          </div>

          {/* EVENT INFORMATION */}

          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 text-sm">

            <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <MapPin size={16} className="shrink-0 text-primary" />
              <span className="truncate">
                {hackathon.location || "Not announced"}
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <Trophy size={16} className="shrink-0 text-primary" />
              <span className="truncate">
                {hackathon.prize || "Not verified"}
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <Clock3 size={16} className="shrink-0 text-primary" />
              <span className="truncate">
                {hackathon.duration || "Not announced"}
              </span>
            </div>

            <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <CalendarDays size={16} className="shrink-0 text-primary" />
              <span className="truncate">
                {formatDate(hackathon.deadline) || "Deadline not announced"}
              </span>
            </div>

          </div>

          {/* MODE */}

          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="secondary">
              {hackathon.mode || "Mode not announced"}
            </Badge>
          </div>

          {/* SKILLS */}

          {hackathon.skills?.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Relevant Skills
              </p>

              <div className="flex flex-wrap gap-2">
                {hackathon.skills.slice(0, 4).map((skill, index) => (
                  <Badge
                    key={`${skill}-${index}`}
                    variant="secondary"
                    className="font-normal"
                  >
                    {skill}
                  </Badge>
                ))}

                {hackathon.skills.length > 4 && (
                  <Badge variant="outline">
                    +{hackathon.skills.length - 4} more
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* DESCRIPTION */}

          <p className="mt-5 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {hackathon.description ||
              "Event information will be updated after official verification."}
          </p>

          {/* VERIFICATION INFORMATION */}

          <div className="mt-4 rounded-xl border bg-muted/30 p-3">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />

              <div className="min-w-0">
                <p className="text-xs font-semibold">
                  Opportunity Information
                </p>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {eventStatus === "verified"
                    ? "Event details have been verified. Check the official source for the latest information."
                    : eventStatus === "expired"
                    ? "This event is marked closed or expired."
                    : "Current event availability and registration details are awaiting official verification."}
                </p>

                {hackathon.lastVerifiedAt && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Last verified: {formatDate(hackathon.lastVerifiedAt)}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ACTIONS */}

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">

              <Button
                type="button"
                variant={saved ? "default" : "outline"}
                onClick={handleSaveHackathon}
                className="rounded-xl"
              >
                <Heart
                  className={`mr-2 h-4 w-4 ${
                    saved ? "fill-current" : ""
                  }`}
                />
                {saved ? "Saved" : "Save"}
              </Button>

              {canRegister ? (
                <Button
                  asChild
                  className="rounded-xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <a
                    href={hackathon.registerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register Now
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="secondary"
                  className="rounded-xl"
                  onClick={(event) => {
                    event.stopPropagation();
                    setOpen(true);
                  }}
                >
                  View Details
                </Button>
              )}
            </div>
          </div>

        </CardContent>
      </Card>

      <HackathonDetailsDialog
        open={open}
        onOpenChange={setOpen}
        hackathon={hackathon}
      />
    </>
  );
};

export default HackathonCard;
