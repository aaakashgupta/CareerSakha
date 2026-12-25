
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
  Trophy,
  Clock3,
  CalendarDays,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Info,
} from "lucide-react";

const getEventStatus = (hackathon) => {
  if (hackathon.verificationStatus === "expired") return "expired";

  if (hackathon.verificationStatus !== "verified") return "pending";

  if (hackathon.deadline) {
    const deadline = new Date(`${hackathon.deadline}T23:59:59`);

    if (!Number.isNaN(deadline.getTime()) && deadline < new Date()) {
      return "expired";
    }
  }

  return "verified";
};

const formatDate = (value) => {
  if (!value) return "Not announced";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const HackathonDetailsDialog = ({
  open,
  onOpenChange,
  hackathon,
}) => {
  if (!hackathon) return null;

  const eventStatus = getEventStatus(hackathon);

  const statusConfig = {
    verified: {
      label: "Verified Opportunity",
      icon: ShieldCheck,
      className: "border-green-200 bg-green-50 text-green-700",
    },
    pending: {
      label: "Verification Pending",
      icon: AlertCircle,
      className: "border-amber-200 bg-amber-50 text-amber-700",
    },
    expired: {
      label: "Registration Closed",
      icon: AlertCircle,
      className: "border-red-200 bg-red-50 text-red-700",
    },
  };

  const StatusIcon = statusConfig[eventStatus].icon;

  const canRegister =
    eventStatus === "verified" &&
    Boolean(hackathon.registerLink);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-2xl">
        <DialogHeader>
          <div className="mb-2 flex flex-wrap gap-2">
            <Badge
              variant="outline"
              className={statusConfig[eventStatus].className}
            >
              <StatusIcon size={14} className="mr-1" />
              {statusConfig[eventStatus].label}
            </Badge>

            {hackathon.featured && (
              <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                ⭐ Featured
              </Badge>
            )}
          </div>

          <DialogTitle className="text-2xl font-bold">
            {hackathon.title}
          </DialogTitle>

          <DialogDescription className="text-base">
            {hackathon.company}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-2 rounded-xl bg-muted/50 p-3">
            <MapPin size={18} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-medium">{hackathon.location || "Not announced"}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-muted/50 p-3">
            <Trophy size={18} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Prize</p>
              <p className="font-medium">{hackathon.prize || "Not verified"}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-muted/50 p-3">
            <Clock3 size={18} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="font-medium">{hackathon.duration || "Not announced"}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-muted/50 p-3">
            <CalendarDays size={18} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Registration deadline</p>
              <p className="font-medium">{formatDate(hackathon.deadline)}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Badge variant="secondary">
            {hackathon.mode || "Mode not announced"}
          </Badge>

          {hackathon.listingType === "preview" && (
            <Badge variant="outline">Preview Listing</Badge>
          )}
        </div>

        <section className="mt-6">
          <h3 className="mb-3 font-semibold">About this Opportunity</h3>
          <p className="leading-7 text-muted-foreground">
            {hackathon.description || "Description not available."}
          </p>
        </section>

        <section className="mt-6">
          <h3 className="mb-3 flex items-center gap-2 font-semibold">
            <BookOpen size={18} />
            Skills & Preparation Areas
          </h3>

          {hackathon.skills?.length ? (
            <div className="flex flex-wrap gap-2">
              {hackathon.skills.map((skill, index) => (
                <Badge key={`${skill}-${index}`} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Skills information not announced.
            </p>
          )}
        </section>

        <section className="mt-6">
          <h3 className="mb-3 font-semibold">Eligibility</h3>

          {hackathon.eligibility?.length ? (
            <ul className="space-y-2 text-muted-foreground">
              {hackathon.eligibility.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              Eligibility details have not been announced.
            </p>
          )}
        </section>

        <section className="mt-6">
          <h3 className="mb-3 font-semibold">Themes</h3>

          {hackathon.themes?.length ? (
            <div className="flex flex-wrap gap-2">
              {hackathon.themes.map((theme, index) => (
                <Badge key={`${theme}-${index}`} variant="secondary">
                  {theme}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Themes not announced.
            </p>
          )}
        </section>

        <section className="mt-6">
          <h3 className="mb-3 font-semibold">Benefits</h3>

          {hackathon.benefits?.length ? (
            <ul className="space-y-2 text-muted-foreground">
              {hackathon.benefits.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              Benefits have not been announced.
            </p>
          )}
        </section>

        <section className="mt-6 rounded-xl border p-4">
          <h3 className="mb-3 flex items-center gap-2 font-semibold">
            <Info size={18} />
            Verification Information
          </h3>

          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">Status:</strong>{" "}
              {statusConfig[eventStatus].label}
            </p>

            <p>
              <strong className="text-foreground">Last verified:</strong>{" "}
              {formatDate(hackathon.lastVerifiedAt)}
            </p>

            {hackathon.sourceUrl && (
              <p>
                <strong className="text-foreground">Official information:</strong>{" "}
                <a
                  href={hackathon.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  Visit source website
                </a>
              </p>
            )}
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>

          {canRegister ? (
            <Button asChild>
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
            <Button type="button" disabled>
              Registration Not Available
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HackathonDetailsDialog;
