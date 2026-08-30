import { Star, MapPin, IndianRupee, Briefcase, ExternalLink } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FeaturedJobs = ({ jobs = [] }) => {
  const featuredJobs = jobs.filter((job) => job.featured);

  if (featuredJobs.length === 0) {
    return null;
  }

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />

            <h2 className="text-2xl font-bold">
              Featured Jobs
            </h2>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Top opportunities from leading companies.
          </p>
        </div>

        <Badge variant="secondary">
          {featuredJobs.length} Featured
        </Badge>
      </div>

      {/* Featured Job Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredJobs.map((job) => (
          <Card
            key={job.id}
            className="group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Featured Label */}
            <div className="absolute right-4 top-4">
              <Badge className="gap-1">
                <Star className="h-3 w-3 fill-current" />
                Featured
              </Badge>
            </div>

            <CardContent className="p-6">
              {/* Company */}
              <div className="flex items-center gap-4 pr-20">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="h-14 w-14 rounded-xl border bg-white object-contain p-2"
                />

                <div>
                  <h3 className="text-lg font-bold">
                    {job.role}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {job.company}
                  </p>
                </div>
              </div>

              {/* Job Info */}
              <div className="mt-5 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>{job.location}</span>
                </div>

                <div className="flex items-center gap-2">
                  <IndianRupee size={16} />
                  <span>{job.salary}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Briefcase size={16} />
                  <span>{job.type}</span>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>

              {/* Apply */}
              <div className="mt-6">
                <Button
                  asChild
                  className="w-full"
                >
                  <a
                    href={job.applyLink}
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
        ))}
      </div>
    </section>
  );
};

export default FeaturedJobs;