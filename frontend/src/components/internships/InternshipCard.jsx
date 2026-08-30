import { useState } from "react";

import {
  MapPin,
  IndianRupee,
  Clock3,
  Heart,
  ExternalLink,
} from "lucide-react";

import toast from "react-hot-toast";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import InternshipDetailsDialog from "./InternshipDetailsDialog";

const InternshipCard = ({ internship }) => {
  const [open, setOpen] = useState(false);

  // ==========================================
  // CHECK SAVED STATUS
  // ==========================================

  const [saved, setSaved] = useState(() => {
    try {
      const savedInternships = JSON.parse(
        localStorage.getItem("savedInternships") || "[]"
      );

      return savedInternships.some(
        (item) => item.id === internship.id
      );
    } catch {
      return false;
    }
  });

  // ==========================================
  // SAVE / UNSAVE
  // ==========================================

  const handleSaveInternship = (event) => {
    event.stopPropagation();

    try {
      const savedInternships = JSON.parse(
        localStorage.getItem("savedInternships") || "[]"
      );

      let updatedInternships;

      if (saved) {
        // REMOVE
        updatedInternships =
          savedInternships.filter(
            (item) => item.id !== internship.id
          );

        localStorage.setItem(
          "savedInternships",
          JSON.stringify(updatedInternships)
        );

        setSaved(false);

        toast.success(
          "Internship removed from saved jobs"
        );
      } else {
        // ADD
        const alreadySaved =
          savedInternships.some(
            (item) => item.id === internship.id
          );

        if (alreadySaved) {
          updatedInternships = savedInternships;
        } else {
          updatedInternships = [
            ...savedInternships,
            internship,
          ];
        }

        localStorage.setItem(
          "savedInternships",
          JSON.stringify(updatedInternships)
        );

        setSaved(true);

        toast.success(
          "Internship saved successfully ❤️"
        );
      }

      // Update SavedInternships instantly
      window.dispatchEvent(
        new Event("savedInternshipsUpdated")
      );
    } catch (error) {
      console.error(
        "Error saving internship:",
        error
      );

      toast.error(
        "Unable to save internship"
      );
    }
  };

  return (
    <>
      {/* ==========================================
          INTERNSHIP CARD
      ========================================== */}

      <Card
        onClick={() => setOpen(true)}
        className="group cursor-pointer rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl"
      >
        <CardContent className="p-6">

          {/* HEADER */}

          <div className="flex items-start justify-between gap-4">

            <div className="flex min-w-0 items-center gap-4">

              {/* COMPANY LOGO */}

              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white">

                <img
                  src={internship.logo}
                  alt={`${internship.company} logo`}
                  onError={(event) => {
                    event.currentTarget.style.display =
                      "none";
                  }}
                  className="h-full w-full object-contain p-2"
                />

              </div>


              {/* COMPANY INFO */}

              <div className="min-w-0">

                <h2 className="truncate text-lg font-bold">
                  {internship.role}
                </h2>

                <p className="text-sm text-muted-foreground">
                  {internship.company}
                </p>

              </div>

            </div>


            {/* HEART */}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleSaveInternship}
              className="shrink-0 hover:bg-red-50"
              aria-label={
                saved
                  ? "Remove saved internship"
                  : "Save internship"
              }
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


          {/* FEATURED */}

          {internship.featured && (
            <div className="mt-4">
              <Badge>
                ⭐ Featured Internship
              </Badge>
            </div>
          )}


          {/* DETAILS */}

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">

            <div className="flex items-center gap-1">
              <MapPin size={16} />
              <span>{internship.location}</span>
            </div>

            <div className="flex items-center gap-1">
              <IndianRupee size={16} />
              <span>{internship.stipend}</span>
            </div>

            <div className="flex items-center gap-1">
              <Clock3 size={16} />
              <span>{internship.duration}</span>
            </div>

          </div>


          {/* TYPE */}

          <div className="mt-4">
            <Badge variant="secondary">
              {internship.type}
            </Badge>
          </div>


          {/* SKILLS */}

          <div className="mt-5 flex flex-wrap gap-2">

            {internship.skills?.map(
              (skill, index) => (
                <Badge
                  key={`${skill}-${index}`}
                  variant="secondary"
                >
                  {skill}
                </Badge>
              )
            )}

          </div>


          {/* DESCRIPTION */}

          <p className="mt-5 line-clamp-2 text-sm leading-6 text-muted-foreground">
            {internship.description}
          </p>


          {/* ACTION BUTTONS */}

          <div className="mt-6 flex items-center justify-between gap-3">

            {/* SAVE */}

            <Button
              type="button"
              variant={
                saved ? "default" : "outline"
              }
              onClick={handleSaveInternship}
            >
              <Heart
                className={`mr-2 h-4 w-4 ${
                  saved ? "fill-current" : ""
                }`}
              />

              {saved ? "Saved" : "Save"}
            </Button>


            {/* APPLY */}

            <Button
              asChild
              onClick={(event) =>
                event.stopPropagation()
              }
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