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
} from "lucide-react";

const InternshipDetailsDialog = ({
  open,
  onOpenChange,
  internship,
}) => {
  if (!internship) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">

        {/* ==========================================
            HEADER
        ========================================== */}

        <DialogHeader>
          <div className="flex items-start gap-4">

            {/* Company Logo */}

            <img
              src={internship.logo}
              alt={internship.company}
              className="h-16 w-16 rounded-xl border bg-white object-contain p-2"
            />

            <div className="flex-1">

              <DialogTitle className="text-2xl font-bold">
                {internship.role}
              </DialogTitle>

              <DialogDescription className="mt-1 text-base">
                {internship.company}
              </DialogDescription>

            </div>

          </div>
        </DialogHeader>


        {/* ==========================================
            INTERNSHIP INFORMATION
        ========================================== */}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* Location */}

          <div className="rounded-xl border p-4">

            <MapPin className="mb-2 h-5 w-5 text-primary" />

            <p className="text-xs text-muted-foreground">
              Location
            </p>

            <p className="mt-1 font-medium">
              {internship.location}
            </p>

          </div>


          {/* Stipend */}

          <div className="rounded-xl border p-4">

            <IndianRupee className="mb-2 h-5 w-5 text-primary" />

            <p className="text-xs text-muted-foreground">
              Stipend
            </p>

            <p className="mt-1 font-medium">
              {internship.stipend}
            </p>

          </div>


          {/* Duration */}

          <div className="rounded-xl border p-4">

            <Clock3 className="mb-2 h-5 w-5 text-primary" />

            <p className="text-xs text-muted-foreground">
              Duration
            </p>

            <p className="mt-1 font-medium">
              {internship.duration}
            </p>

          </div>


          {/* Type */}

          <div className="rounded-xl border p-4">

            <Briefcase className="mb-2 h-5 w-5 text-primary" />

            <p className="text-xs text-muted-foreground">
              Type
            </p>

            <p className="mt-1 font-medium">
              {internship.type}
            </p>

          </div>

        </div>


        {/* ==========================================
            FEATURED
        ========================================== */}

        {internship.featured && (
          <div className="mt-6">
            <Badge className="gap-1">
              ⭐ Featured Internship
            </Badge>
          </div>
        )}


        {/* ==========================================
            SKILLS
        ========================================== */}

        <div className="mt-7">

          <h3 className="mb-3 text-lg font-semibold">
            Required Skills
          </h3>

          <div className="flex flex-wrap gap-2">

            {internship.skills?.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-3 py-1"
              >
                {skill}
              </Badge>
            ))}

          </div>

        </div>


        {/* ==========================================
            DESCRIPTION
        ========================================== */}

        <div className="mt-7">

          <h3 className="mb-3 text-lg font-semibold">
            Internship Description
          </h3>

          <p className="leading-7 text-muted-foreground">
            {internship.description}
          </p>

        </div>


        {/* ==========================================
            RESPONSIBILITIES
        ========================================== */}

        {internship.responsibilities?.length > 0 && (
          <div className="mt-7">

            <h3 className="mb-3 text-lg font-semibold">
              Responsibilities
            </h3>

            <ul className="space-y-3">

              {internship.responsibilities.map(
                (item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-primary"
                    />

                    <span>{item}</span>
                  </li>
                )
              )}

            </ul>

          </div>
        )}


        {/* ==========================================
            REQUIREMENTS
        ========================================== */}

        {internship.requirements?.length > 0 && (
          <div className="mt-7">

            <h3 className="mb-3 text-lg font-semibold">
              Requirements
            </h3>

            <ul className="space-y-3">

              {internship.requirements.map(
                (item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-muted-foreground"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-primary"
                    />

                    <span>{item}</span>
                  </li>
                )
              )}

            </ul>

          </div>
        )}


        {/* ==========================================
            BENEFITS
        ========================================== */}

        {internship.benefits?.length > 0 && (
          <div className="mt-7">

            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
              <Gift size={20} />
              Benefits
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">

              {internship.benefits.map(
                (benefit, index) => (
                  <div
                    key={index}
                    className="rounded-lg border px-4 py-3 text-sm text-muted-foreground"
                  >
                    {benefit}
                  </div>
                )
              )}

            </div>

          </div>
        )}


        {/* ==========================================
            APPLY BUTTON
        ========================================== */}

        <div className="mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-end">

          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>

          <Button
            asChild
            size="lg"
          >
            <a
              href={internship.applyLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply Now

              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>

        </div>

      </DialogContent>
    </Dialog>
  );
};

export default InternshipDetailsDialog;