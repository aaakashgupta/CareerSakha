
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
  Briefcase,
  ExternalLink,
  Clock3,
  CheckCircle2,
  Gift,
  ShieldCheck,
  AlertCircle,
  CalendarDays,
  Building2,
  Globe,
  GraduationCap,
  Sparkles,
  FileCheck2,
} from "lucide-react";

const getVerificationInfo = (status) => {
  switch (String(status || "pending").toLowerCase()) {
    case "verified":
      return {
        label: "Verified",
        icon: ShieldCheck,
        className:
          "border-emerald-200 bg-emerald-50 text-emerald-700",
        description:
          "This listing has been checked by CareerSakha against its stated source.",
      };

    case "expired":
      return {
        label: "Expired",
        icon: Clock3,
        className: "border-red-200 bg-red-50 text-red-700",
        description:
          "This opportunity is marked as expired. Do not submit an application through this listing.",
      };

    default:
      return {
        label: "Verification Pending",
        icon: AlertCircle,
        className:
          "border-amber-200 bg-amber-50 text-amber-700",
        description:
          "The opportunity details have not yet been independently verified.",
      };
  }
};

const formatDate = (date) => {
  if (!date) return null;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return null;

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className="rounded-xl border border-border/70 bg-card p-4 transition-colors hover:bg-muted/30">
    <Icon className="mb-3 h-5 w-5 text-primary" />

    <p className="text-xs text-muted-foreground">
      {label}
    </p>

    <p className="mt-1 break-words text-sm font-semibold">
      {value || "Not specified"}
    </p>
  </div>
);

const DetailList = ({ title, items }) => {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="mt-7">
      <h3 className="mb-4 text-lg font-semibold">
        {title}
      </h3>

      <ul className="space-y-3">
        {items.map((item, index) => (
          <li
            key={`${title}-${index}`}
            className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
          >
            <CheckCircle2
              size={18}
              className="mt-1 shrink-0 text-primary"
            />

            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

const JobDetailsDialog = ({ open, onOpenChange, job }) => {
  if (!job) return null;

  const applyUrl = job.applicationUrl || job.applyLink || "";
  const sourceUrl = job.sourceUrl || applyUrl;

  const isExpired =
    String(job.verificationStatus || "").toLowerCase() ===
    "expired";

  const isPreview = job.listingType === "preview";

  const verification = getVerificationInfo(
    job.verificationStatus
  );

  const VerificationIcon = verification.icon;

  const skills = Array.isArray(job.skills) ? job.skills : [];
  const benefits = Array.isArray(job.benefits)
    ? job.benefits
    : [];

  const lastVerified = formatDate(job.lastVerifiedAt);
  const deadline = formatDate(job.deadline);

  const salary =
    job.salary && job.salary !== "Not disclosed"
      ? job.salary
      : "Not disclosed";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-2xl p-5 sm:p-7">

        {/* HEADER */}
        <DialogHeader>
          <div className="flex items-start gap-4">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white p-2">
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
                <Building2 className="h-8 w-8 text-slate-500" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <DialogTitle className="text-xl font-bold sm:text-2xl">
                {job.role || "Job Opportunity"}
              </DialogTitle>

              <DialogDescription className="mt-2 flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 shrink-0" />
                {job.company || "Company not specified"}
              </DialogDescription>

              <div className="mt-3 flex flex-wrap gap-2">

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

                {job.featured && (
                  <Badge className="bg-indigo-600 text-white">
                    Featured
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </DialogHeader>

        {/* VERIFICATION INFORMATION */}
        <section className="mt-5 rounded-xl border border-border/70 bg-muted/30 p-4">
          <div className="flex items-start gap-3">
            <VerificationIcon className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />

            <div>
              <p className="text-sm font-semibold">
                Listing Verification
              </p>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {verification.description}
              </p>

              {job.verificationNote && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {job.verificationNote}
                </p>
              )}

              {lastVerified && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Last verified: {lastVerified}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* PREVIEW NOTICE */}
        {isPreview && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-800">
              <AlertCircle className="h-4 w-4" />
              Illustrative Preview Opportunity
            </p>

            <p className="mt-2 text-sm leading-6 text-amber-800">
              This is a sample career profile for exploration and
              preparation. It is not a confirmed active vacancy.
              Visit the official company careers website to find
              actual openings and check their eligibility.
            </p>
          </div>
        )}

        {/* JOB INFORMATION */}
        <section className="mt-6">
          <h3 className="mb-4 text-lg font-semibold">
            Opportunity Overview
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            <InfoCard
              icon={MapPin}
              label="Location"
              value={job.location}
            />

            <InfoCard
              icon={IndianRupee}
              label="Salary"
              value={salary}
            />

            <InfoCard
              icon={Briefcase}
              label="Job Type"
              value={job.type}
            />

            <InfoCard
              icon={Clock3}
              label="Experience"
              value={job.experience}
            />

            <InfoCard
              icon={Globe}
              label="Work Mode"
              value={
                job.workMode && job.workMode !== "unspecified"
                  ? job.workMode
                  : "Not specified"
              }
            />

            <InfoCard
              icon={GraduationCap}
              label="Category"
              value={job.category}
            />

            <InfoCard
              icon={CalendarDays}
              label="Application Deadline"
              value={deadline || "Not specified"}
            />

            <InfoCard
              icon={FileCheck2}
              label="Listing Type"
              value={isPreview ? "Preview" : "Opportunity"}
            />

          </div>
        </section>

        {/* SKILLS */}
        {skills.length > 0 && (
          <section className="mt-7">
            <h3 className="mb-4 text-lg font-semibold">
              Skills to Prepare
            </h3>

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
        {job.description && (
          <section className="mt-7">
            <h3 className="mb-3 text-lg font-semibold">
              About This Role
            </h3>

            <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
              {job.description}
            </p>
          </section>
        )}

        {/* RESPONSIBILITIES */}
        <DetailList
          title="Responsibilities"
          items={job.responsibilities}
        />

        {/* REQUIREMENTS */}
        <DetailList
          title="Skills & Preparation Requirements"
          items={job.requirements}
        />

        {/* ELIGIBILITY */}
        {job.eligibility && (
          <section className="mt-7">
            <h3 className="mb-3 text-lg font-semibold">
              Eligibility Information
            </h3>

            <div className="rounded-xl border border-border/70 bg-muted/30 p-4">
              <p className="text-sm leading-7 text-muted-foreground">
                {job.eligibility}
              </p>
            </div>
          </section>
        )}

        {/* BENEFITS */}
        {benefits.length > 0 && (
          <section className="mt-7">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
              <Gift className="h-5 w-5" />
              Benefits
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <div
                  key={`${benefit}-${index}`}
                  className="rounded-xl border px-4 py-3 text-sm text-muted-foreground"
                >
                  {benefit}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* OFFICIAL SOURCE */}
        {sourceUrl && (
          <section className="mt-7 rounded-xl border border-border/70 p-4">
            <h3 className="flex items-center gap-2 text-base font-semibold">
              <Globe className="h-5 w-5 text-primary" />
              Official Company Source
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Use the official company website to check current
              vacancies, job requirements and application details.
            </p>

            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 break-all text-sm font-medium text-primary hover:underline"
            >
              Visit Official Source
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </section>
        )}

        {/* FOOTER ACTIONS */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">

          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>

          <Button
            type="button"
            size="lg"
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
            {isExpired ? "Opportunity Expired" : "Visit Careers Page"}

            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>

        </div>

      </DialogContent>
    </Dialog>
  );
};

export default JobDetailsDialog;
