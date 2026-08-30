import { useEffect, useState } from "react";
import {
  Heart,
  Trash2,
  MapPin,
  IndianRupee,
  Briefcase,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const jobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    setSavedJobs(jobs);
  }, []);

  const removeJob = (jobId) => {
    const updatedJobs = savedJobs.filter(
      (job) => job.id !== jobId
    );

    localStorage.setItem(
      "savedJobs",
      JSON.stringify(updatedJobs)
    );

    setSavedJobs(updatedJobs);
  };

  if (savedJobs.length === 0) {
    return (
      <Card className="rounded-2xl">
        <CardContent className="py-16 text-center">
          <Heart
            size={50}
            className="mx-auto text-muted-foreground mb-4"
          />

          <h2 className="text-xl font-semibold">
            No Saved Jobs
          </h2>

          <p className="text-muted-foreground mt-2">
            Jobs you save will appear here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {savedJobs.map((job) => (
        <Card
          key={job.id}
          className="rounded-2xl hover:shadow-xl transition-all"
        >
          <CardContent className="p-6">

            {/* Company */}
            <div className="flex items-center gap-4">
              <img
                src={job.logo}
                alt={job.company}
                className="w-14 h-14 rounded-xl border p-2 bg-white object-contain"
              />

              <div>
                <h2 className="font-bold text-lg">
                  {job.role}
                </h2>

                <p className="text-sm text-muted-foreground">
                  {job.company}
                </p>
              </div>
            </div>

            {/* Details */}
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">

              <div className="flex items-center gap-2">
                <MapPin size={16} />
                {job.location}
              </div>

              <div className="flex items-center gap-2">
                <IndianRupee size={16} />
                {job.salary}
              </div>

              <div className="flex items-center gap-2">
                <Briefcase size={16} />
                {job.type}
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

            {/* Buttons */}
            <div className="mt-6 flex gap-3">

              <Button
                asChild
                className="flex-1"
              >
                <a
                  href={job.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply Now
                </a>
              </Button>

              <Button
                variant="outline"
                size="icon"
                onClick={() => removeJob(job.id)}
              >
                <Trash2 size={18} />
              </Button>

            </div>

          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SavedJobs;