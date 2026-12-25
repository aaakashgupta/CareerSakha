
import {
  Star,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Info,
} from "lucide-react";

import InternshipCard from "./InternshipCard";

import { Button } from "@/components/ui/button";

const FeaturedInternships = ({ internships = [] }) => {
  const featuredInternships = internships.filter(
    (internship) => internship.featured === true
  );

  if (featuredInternships.length === 0) {
    return null;
  }

  const verifiedCount = featuredInternships.filter(
    (internship) =>
      String(internship.verificationStatus || "").toLowerCase() ===
      "verified"
  ).length;

  const pendingCount = featuredInternships.length - verifiedCount;

  return (
    <section className="relative space-y-6 overflow-hidden rounded-3xl border bg-gradient-to-br from-violet-500/[0.06] via-background to-blue-500/[0.06] p-5 sm:p-7">

      {/* DECORATIVE BACKGROUND */}

      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      {/* HEADER */}

      <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="rounded-xl bg-amber-500/10 p-2">
              <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Handpicked opportunities
            </span>
          </div>

          <h2 className="flex flex-wrap items-center gap-2 text-2xl font-bold sm:text-3xl">
            Featured Internships

            <Sparkles className="h-6 w-6 text-violet-500" />
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Explore highlighted internship listings and discover
            opportunities that may match your career interests.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-2xl border bg-background/80 px-4 py-3 shadow-sm sm:self-center">
          <div className="text-center">
            <p className="text-2xl font-bold tabular-nums">
              {featuredInternships.length}
            </p>

            <p className="text-xs text-muted-foreground">
              Featured
            </p>
          </div>
        </div>
      </div>

      {/* STATUS SUMMARY */}

      <div className="relative flex flex-wrap gap-3">

        <div className="flex items-center gap-2 rounded-xl border bg-background/80 px-3 py-2 text-xs">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>
            {verifiedCount} Verified
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-xl border bg-background/80 px-3 py-2 text-xs">
          <Info className="h-4 w-4 text-amber-500" />
          <span>
            {pendingCount} Pending / Other
          </span>
        </div>
      </div>

      {/* FEATURED INTERNSHIP GRID */}

      <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredInternships.map((internship) => (
          <InternshipCard
            key={internship.id}
            internship={internship}
          />
        ))}
      </div>

      {/* FOOTNOTE */}

      <div className="relative flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />

        <p className="text-xs leading-5 text-muted-foreground">
          Featured is a display label, not a verification badge.
          Always check the official company source for active vacancies,
          eligibility, stipend and application deadlines.
        </p>
      </div>

    </section>
  );
};

export default FeaturedInternships;
