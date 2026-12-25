
import {
  Star,
  MapPin,
  IndianRupee,
  Briefcase,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Clock3,
  Building2,
  Sparkles,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

const FeaturedJobs = ({ jobs = [] }) => {
  const featuredJobs = jobs.filter(
    (job) => job.featured === true
  );

  if (featuredJobs.length === 0) {
    return null;
  }

  return (
    <section className="space-y-5">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
              <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
            </div>

            <h2 className="text-xl font-bold sm:text-2xl">
              Featured Opportunities
            </h2>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Highlighted opportunities selected for discovery.
            Featured does not mean verified.
          </p>
        </div>

        <Badge
          variant="secondary"
          className="rounded-full px-3 py-1"
        >
          {featuredJobs.length} Featured
        </Badge>
      </div>

      {/* Featured Cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        {featuredJobs.map((job) => {
          const verification = getVerificationInfo(
            job.verificationStatus
          );

          const VerificationIcon = verification.icon;

          const skills = Array.isArray(job.skills)
            ? job.skills
            : [];

          const applyUrl =
            job.applicationUrl || job.applyLink || "";

          const isExpired =
            String(job.verificationStatus || "").toLowerCase() ===
            "expired";

          const isPreview = job.listingType === "preview";

          const salary =
            job.salary && job.salary !== "Not disclosed"
              ? job.salary
              : "Not disclosed";

          return (
            <Card
              key={job.id}
              className="group relative overflow-hidden rounded-2xl border border-border/70 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl"
            >

              {/* Featured Accent */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400" />

              <CardContent className="flex h-full flex-col p-5 sm:p-6">

                {/* Company Header */}
                <div className="flex items-start justify-between gap-3">

                  <div className="flex min-w-0 items-center gap-3">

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
                      <h3 className="line-clamp-2 font-bold transition-colors group-hover:text-indigo-600">
                        {job.role || "Job Opportunity"}
                      </h3>

                      <p className="mt-1 truncate text-sm text-muted-foreground">
                        {job.company || "Company not specified"}
                      </p>
                    </div>
                  </div>

                  <Badge className="shrink-0 gap-1 bg-amber-100 text-amber-800 hover:bg-amber-100">
                    <Star className="h-3 w-3 fill-current" />
                    Featured
                  </Badge>
                </div>

                {/* Verification */}
                <div className="mt-5 flex flex-wrap gap-2">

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
                      className="bg-indigo-50 text-indigo-700"
                    >
                      <Sparkles className="mr-1 h-3 w-3" />
                      Preview Listing
                    </Badge>
                  )}
                </div>

                {/* Job Information */}
                <div className="mt-5 space-y-3 text-sm text-muted-foreground">

                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>
                      {job.location || "Location not specified"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <IndianRupee className="h-4 w-4 shrink-0" />
                    <span>{salary}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0" />
                    <span>
                      {job.type || "Job type not specified"}
                    </span>
                  </div>

                </div>

                {/* Experience */}
                <div className="mt-4 flex flex-wrap gap-2">

                  {job.experience && (
                    <Badge variant="outline">
                      {job.experience}
                    </Badge>
                  )}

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
                      Skills
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {skills.slice(0, 4).map((skill, index) => (
                        <Badge
                          key={`${skill}-${index}`}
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
                  </div>
                )}

                {/* Preview Notice */}
                {isPreview && (
                  <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                    Illustrative listing only. This is not a
                    confirmed active vacancy.
                  </p>
                )}

                {/* Apply Button */}
                <div className="mt-auto pt-6">

                  <Button
                    type="button"
                    className="w-full"
                    disabled={!applyUrl || isExpired}
                    onClick={() => {
                      if (applyUrl && !isExpired) {
                        window.open(
                          applyUrl,
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }
                    }}
                  >
                    {isExpired
                      ? "Opportunity Expired"
                      : "Visit Careers Page"}

                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>

                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    Check the official company website for current openings.
                  </p>
                </div>

              </CardContent>
            </Card>
          );
        })}

      </div>
    </section>
  );
};

export default FeaturedJobs;
