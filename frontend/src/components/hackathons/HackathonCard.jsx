import { useState } from "react";

import {
  MapPin,
  Trophy,
  Clock3,
  CalendarDays,
  Heart,
  ExternalLink,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import HackathonDetailsDialog from "./HackathonDetailsDialog";

const HackathonCard = ({ hackathon }) => {
  const [open, setOpen] = useState(false);

  // ==========================================
  // CHECK SAVED STATUS
  // ==========================================

  const [saved, setSaved] = useState(() => {
    try {
      const savedHackathons = JSON.parse(
        localStorage.getItem("savedHackathons") || "[]"
      );

      return savedHackathons.some(
        (item) => item.id === hackathon.id
      );
    } catch {
      return false;
    }
  });

  // ==========================================
  // SAVE / UNSAVE HACKATHON
  // ==========================================

  const handleSaveHackathon = (event) => {
    event.stopPropagation();

    try {
      const savedHackathons = JSON.parse(
        localStorage.getItem("savedHackathons") || "[]"
      );

      let updatedHackathons;

      if (saved) {
        // REMOVE
        updatedHackathons =
          savedHackathons.filter(
            (item) => item.id !== hackathon.id
          );

        setSaved(false);
      } else {
        // ADD
        const alreadySaved =
          savedHackathons.some(
            (item) => item.id === hackathon.id
          );

        updatedHackathons = alreadySaved
          ? savedHackathons
          : [...savedHackathons, hackathon];

        setSaved(true);
      }

      localStorage.setItem(
        "savedHackathons",
        JSON.stringify(updatedHackathons)
      );

      // Notify SavedHackathons
      window.dispatchEvent(
        new Event("savedHackathonsUpdated")
      );
    } catch (error) {
      console.error(
        "Error saving hackathon:",
        error
      );
    }
  };

  return (
    <>
      {/* ==========================================
          HACKATHON CARD
      ========================================== */}

      <Card
        onClick={() => setOpen(true)}
        className="group cursor-pointer rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl"
      >
        <CardContent className="p-6">

          {/* ========================================
              HEADER
          ======================================== */}

          <div className="flex items-start justify-between gap-4">

            <div className="flex min-w-0 items-center gap-4">

              {/* COMPANY LOGO */}

              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white">

                <img
                  src={hackathon.logo}
                  alt={`${hackathon.company} logo`}
                  onError={(event) => {
                    event.currentTarget.style.display =
                      "none";
                  }}
                  className="h-full w-full object-contain p-2"
                />

              </div>


              {/* HACKATHON INFO */}

              <div className="min-w-0">

                <h2 className="line-clamp-2 text-lg font-bold">
                  {hackathon.title}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {hackathon.company}
                </p>

              </div>

            </div>


            {/* ======================================
                SAVE BUTTON
            ====================================== */}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleSaveHackathon}
              className="shrink-0 hover:bg-red-50"
              aria-label={
                saved
                  ? "Remove saved hackathon"
                  : "Save hackathon"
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


          {/* ==========================================
              FEATURED
          ========================================== */}

          {hackathon.featured && (
            <div className="mt-4">
              <Badge>
                ⭐ Featured Hackathon
              </Badge>
            </div>
          )}


          {/* ==========================================
              HACKATHON DETAILS
          ========================================== */}

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">

            {/* Location */}

            <div className="flex items-center gap-1">
              <MapPin size={16} />
              <span>{hackathon.location}</span>
            </div>


            {/* Prize */}

            <div className="flex items-center gap-1">
              <Trophy size={16} />
              <span>{hackathon.prize}</span>
            </div>


            {/* Duration */}

            <div className="flex items-center gap-1">
              <Clock3 size={16} />
              <span>{hackathon.duration}</span>
            </div>

          </div>


          {/* ==========================================
              MODE
          ========================================== */}

          <div className="mt-4">
            <Badge variant="secondary">
              {hackathon.mode}
            </Badge>
          </div>


          {/* ==========================================
              DATE
          ========================================== */}

          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">

            <CalendarDays size={16} />

            <span>
              {hackathon.startDate}
              {" → "}
              {hackathon.endDate}
            </span>

          </div>


          {/* ==========================================
              SKILLS
          ========================================== */}

          <div className="mt-5 flex flex-wrap gap-2">

            {hackathon.skills?.map(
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


          {/* ==========================================
              DESCRIPTION
          ========================================== */}

          <p className="mt-5 line-clamp-2 text-sm leading-6 text-muted-foreground">
            {hackathon.description}
          </p>


          {/* ==========================================
              ACTION BUTTONS
          ========================================== */}

          <div className="mt-6 flex items-center justify-between gap-3">

            {/* SAVE */}

            <Button
              type="button"
              variant={
                saved ? "default" : "outline"
              }
              onClick={handleSaveHackathon}
            >
              <Heart
                className={`mr-2 h-4 w-4 ${
                  saved ? "fill-current" : ""
                }`}
              />

              {saved ? "Saved" : "Save"}

            </Button>


            {/* REGISTER */}

            <Button
              asChild
              onClick={(event) =>
                event.stopPropagation()
              }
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

          </div>

        </CardContent>
      </Card>


      {/* ==========================================
          DETAILS DIALOG
      ========================================== */}

      <HackathonDetailsDialog
        open={open}
        onOpenChange={setOpen}
        hackathon={hackathon}
      />

    </>
  );
};

export default HackathonCard;