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
} from "lucide-react";

const HackathonDetailsDialog = ({
  open,
  onOpenChange,
  hackathon,
}) => {
  if (!hackathon) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-2xl">

        {/* Header */}

        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {hackathon.title}
          </DialogTitle>

          <DialogDescription className="text-base">
            {hackathon.company}
          </DialogDescription>
        </DialogHeader>


        {/* Basic Information */}

        <div className="mt-4 grid gap-4 md:grid-cols-2">

          <div className="flex items-center gap-2">
            <MapPin size={18} />
            <span>{hackathon.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <Trophy size={18} />
            <span>{hackathon.prize}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock3 size={18} />
            <span>{hackathon.duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={18} />
            <span>
              {hackathon.startDate} →{" "}
              {hackathon.endDate}
            </span>
          </div>

        </div>


        {/* Mode */}

        <div className="mt-5">
          <Badge variant="secondary">
            {hackathon.mode}
          </Badge>
        </div>


        {/* Skills */}

        <div className="mt-6">
          <h3 className="mb-3 font-semibold">
            Required Skills
          </h3>

          <div className="flex flex-wrap gap-2">
            {hackathon.skills?.map(
              (skill, index) => (
                <Badge key={index}>
                  {skill}
                </Badge>
              )
            )}
          </div>
        </div>


        {/* Description */}

        <div className="mt-6">
          <h3 className="mb-3 font-semibold">
            About Hackathon
          </h3>

          <p className="leading-7 text-muted-foreground">
            {hackathon.description}
          </p>
        </div>


        {/* Eligibility */}

        <div className="mt-6">
          <h3 className="mb-3 font-semibold">
            Eligibility
          </h3>

          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            {hackathon.eligibility?.map(
              (item, index) => (
                <li key={index}>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>


        {/* Themes */}

        <div className="mt-6">
          <h3 className="mb-3 font-semibold">
            Themes
          </h3>

          <div className="flex flex-wrap gap-2">
            {hackathon.themes?.map(
              (theme, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                >
                  {theme}
                </Badge>
              )
            )}
          </div>
        </div>


        {/* Benefits */}

        <div className="mt-6">
          <h3 className="mb-3 font-semibold">
            Benefits
          </h3>

          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            {hackathon.benefits?.map(
              (item, index) => (
                <li key={index}>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>


        {/* Register */}

        <div className="mt-8 flex justify-end">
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
        </div>

      </DialogContent>
    </Dialog>
  );
};

export default HackathonDetailsDialog;