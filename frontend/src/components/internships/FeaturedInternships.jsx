import { Star } from "lucide-react";

import InternshipCard from "./InternshipCard";

const FeaturedInternships = ({ internships = [] }) => {
  const featuredInternships = internships.filter(
    (internship) => internship.featured === true
  );

  if (featuredInternships.length === 0) {
    return null;
  }

  return (
    <section className="space-y-5">

      {/* Section Header */}
      <div className="flex items-center justify-between">

        <div>
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 fill-current text-primary" />

            <h2 className="text-2xl font-bold">
              Featured Internships
            </h2>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Top internship opportunities selected for you.
          </p>
        </div>

        <span className="hidden rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary sm:block">
          {featuredInternships.length} Featured
        </span>

      </div>


      {/* Featured Internship Grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {featuredInternships.map((internship) => (
          <InternshipCard
            key={internship.id}
            internship={internship}
          />
        ))}

      </div>

    </section>
  );
};

export default FeaturedInternships;