
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  MapPin,
  IndianRupee,
  Clock3,
  Briefcase,
  ExternalLink,
  CheckCircle2,
  Gift,
  ShieldCheck,
  AlertCircle,
  GraduationCap,
  Laptop,
  CalendarDays,
  Building2,
  Globe,
  FileText,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";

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

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Not specified";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const SectionHeading = ({ icon: Icon, children }) => (
  <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
    {Icon && <Icon className="h-5 w-5 text-primary" />}
    {children}
  </h3>
);

const DetailList = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={`${item}-${index}`}
          className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
        >
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className="rounded-xl border bg-card p-4">
    <Icon className="mb-3 h-5 w-5 text-primary" />

    <p className="text-xs text-muted-foreground">{label}</p>

    <p className="mt-1 break-words text-sm font-semibold">
      {value || "Not specified"}
    </p>
  </div>
);

const InternshipDetailsDialog = ({
  open,
  onOpenChange,
  internship,
}) => {
  const [logoError, setLogoError] = useState(false);

  if (!internship) return null;

  const verificationStatus = getVerificationStatus(internship);

  const isExpired = verificationStatus === "expired";

  const isPreview = internship.listingType === "preview";

  const applyUrl =
    internship.applicationUrl ||
    internship.applyLink ||
    "";

  const sourceUrl = internship.sourceUrl || applyUrl;

  const locationText = getLocationText(internship.location);

  const workMode = getWorkMode(internship);

  const skills = Array.isArray(internship.skills)
    ? internship.skills
    : [];

  const responsibilities = Array.isArray(
    internship.responsibilities
  )
    ? internship.responsibilities
    : [];

  const requirements = Array.isArray(internship.requirements)
    ? internship.requirements
    : [];

  const benefits = Array.isArray(internship.benefits)
    ? internship.benefits
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-2xl p-0">

        {/* HEADER */}

        <div className="relative overflow-hidden border-b bg-gradient-to-br from-violet-500/10 via-background to-blue-500/10 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />

          <DialogHeader className="relative">
            <div className="flex items-start gap-4">

              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-white shadow-sm">
                {internship.logo && !logoError ? (
                  <img
                    src={internship.logo}
                    alt={`${internship.company || "Company"} logo`}
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain p-2"
                  />
                ) : (
                  <Building2 className="h-8 w-8 text-slate-500" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <DialogTitle className="text-xl font-bold sm:text-2xl">
                  {internship.role || "Internship Opportunity"}
                </DialogTitle>

                <DialogDescription className="mt-2 flex items-center gap-2 text-sm">
                  <Building2 className="h-4 w-4 shrink-0" />
                  {internship.company || "Company not specified"}
                </DialogDescription>

                <div className="mt-3 flex flex-wrap gap-2">
                  {internship.featured && (
                    <Badge className="gap-1 bg-violet-600 text-white">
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
                    ) : verificationStatus === "expired" ? (
                      <XCircle className="mr-1 h-3 w-3" />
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
              </div>
            </div>
          </DialogHeader>
        </div>

        <div className="space-y-8 p-6 sm:p-8">

          {/* PREVIEW WARNING */}

          {isPreview && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />

              <div>
                <h3 className="font-semibold text-amber-600">
                  Company Role Preview
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  This listing is an illustrative role preview,
                  not confirmation of an active internship vacancy.
                  Visit the official company source to check current
                  openings, eligibility, stipend and deadlines.
                </p>
              </div>
            </div>
          )}

          {/* INFORMATION GRID */}

          <section>
            <SectionHeading icon={Briefcase}>
              Internship Overview
            </SectionHeading>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <InfoCard
                icon={MapPin}
                label="Location"
                value={locationText}
              />

              <InfoCard
                icon={IndianRupee}
                label="Stipend"
                value={internship.stipend || "Not disclosed"}
              />

              <InfoCard
                icon={Clock3}
                label="Duration"
                value={internship.duration}
              />

              <InfoCard
                icon={Briefcase}
                label="Internship Type"
                value={internship.type}
              />

              <InfoCard
                icon={Laptop}
                label="Work Mode"
                value={workMode}
              />

              <InfoCard
                icon={GraduationCap}
                label="Eligibility"
                value={internship.eligibility}
              />
            </div>
          </section>

          {/* IMPORTANT DATES */}

          <section className="rounded-2xl border bg-muted/20 p-5">
            <SectionHeading icon={CalendarDays}>
              Important Dates
            </SectionHeading>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  Application Deadline
                </p>
                <p className="mt-1 font-semibold">
                  {formatDate(internship.deadline)}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Last Verified
                </p>
                <p className="mt-1 font-semibold">
                  {formatDate(internship.lastVerifiedAt)}
                </p>
              </div>
            </div>
          </section>

          {/* SKILLS */}

          {skills.length > 0 && (
            <section>
              <SectionHeading icon={Target}>
                Skills & Technologies
              </SectionHeading>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge
                    key={`${skill}-${index}`}
                    variant="secondary"
                    className="rounded-lg px-3 py-1.5"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </section>
          )}

          {/* DESCRIPTION */}

          <section>
            <SectionHeading icon={FileText}>
              Internship Description
            </SectionHeading>

            <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
              {internship.description ||
                "No detailed description is currently available. Please refer to the official company source."}
            </p>
          </section>

          {/* RESPONSIBILITIES */}

          {responsibilities.length > 0 && (
            <section>
              <SectionHeading icon={CheckCircle2}>
                Responsibilities
              </SectionHeading>

              <DetailList items={responsibilities} />
            </section>
          )}

          {/* REQUIREMENTS */}

          {requirements.length > 0 && (
            <section>
              <SectionHeading icon={GraduationCap}>
                Requirements
              </SectionHeading>

              <DetailList items={requirements} />
            </section>
          )}

          {/* BENEFITS */}

          {benefits.length > 0 && (
            <section>
              <SectionHeading icon={Gift}>
                Benefits
              </SectionHeading>

              <div className="grid gap-3 sm:grid-cols-2">
                {benefits.map((benefit, index) => (
                  <div
                    key={`${benefit}-${index}`}
                    className="flex items-start gap-2 rounded-xl border p-4 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {benefit}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* VERIFICATION DETAILS */}

          <section className="rounded-2xl border p-5">
            <SectionHeading icon={ShieldCheck}>
              Verification Information
            </SectionHeading>

            <div className="flex items-start gap-3">
              {verificationStatus === "verified" ? (
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              )}

              <div>
                <p className="font-medium">
                  {verificationStatus === "verified"
                    ? "Verification marked complete"
                    : verificationStatus === "expired"
                    ? "This opportunity is expired"
                    : "Verification is pending"}
                </p>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {internship.verificationNote ||
                    "Check the official company source for the latest vacancy information. CareerSakha does not guarantee that this internship is currently accepting applications."}
                </p>
              </div>
            </div>
          </section>

          {/* OFFICIAL SOURCE */}

          {sourceUrl && (
            <section className="rounded-2xl border bg-muted/20 p-5">
              <SectionHeading icon={Globe}>
                Official Company Source
              </SectionHeading>

              <p className="mb-4 text-sm leading-6 text-muted-foreground">
                Use the official source to confirm the current
                opening, eligibility criteria and application
                instructions.
              </p>

              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Visit Official Careers Page
                <ExternalLink className="h-4 w-4" />
              </a>
            </section>
          )}

          {/* FOOTER ACTIONS */}

          <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="rounded-xl"
            >
              Close
            </Button>

            {applyUrl && !isExpired ? (
              <Button
                asChild
                size="lg"
                className="rounded-xl"
              >
                <a
                  href={applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Application / Careers Page
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            ) : (
              <Button
                type="button"
                size="lg"
                disabled
                className="rounded-xl"
              >
                {isExpired
                  ? "Application Closed"
                  : "Application Link Unavailable"}
              </Button>
            )}
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InternshipDetailsDialog;
