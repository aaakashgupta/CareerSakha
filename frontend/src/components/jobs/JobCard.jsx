import { useState } from "react";
import {
  MapPin,
  IndianRupee,
  Briefcase,
  Heart,
  ExternalLink,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import JobDetailsDialog from "./JobDetailsDialog";

const JobCard = ({ job }) => {
  const [open, setOpen] = useState(false);

  const [saved, setSaved] = useState(() => {
    const savedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    return savedJobs.some((savedJob) => savedJob.id === job.id);
  });

  const handleSaveJob = (event) => {
    event.stopPropagation();

    const savedJobs = JSON.parse(
      localStorage.getItem("savedJobs") || "[]"
    );

    if (saved) {
      const updatedJobs = savedJobs.filter(
        (savedJob) => savedJob.id !== job.id
      );

      localStorage.setItem(
        "savedJobs",
        JSON.stringify(updatedJobs)
      );

      setSaved(false);
    } else {
      const updatedJobs = [...savedJobs, job];

      localStorage.setItem(
        "savedJobs",
        JSON.stringify(updatedJobs)
      );

      setSaved(true);
    }
  };

  return (
    <>
      <Card
        onClick={() => setOpen(true)}
        className="group cursor-pointer border hover:border-indigo-500 transition-all duration-300 hover:shadow-xl rounded-2xl"
      >
        <CardContent className="p-6">

          {/* Company Header */}
          <div className="flex items-start justify-between">

            <div className="flex items-center gap-4">

              <img
                src={job.logo}
                alt={job.company}
                className="w-14 h-14 rounded-xl border object-contain p-2 bg-white"
              />

              <div>
                <h2 className="text-lg font-bold">
                  {job.role}
                </h2>

                <p className="text-sm text-muted-foreground">
                  {job.company}
                </p>
              </div>

            </div>

            {/* Save Icon */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleSaveJob}
              className="hover:bg-red-50"
            >
              <Heart
                className={`w-5 h-5 transition-all ${
                  saved
                    ? "fill-red-500 text-red-500"
                    : "text-muted-foreground"
                }`}
              />
            </Button>

          </div>


          {/* Job Details */}
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">

            <div className="flex items-center gap-1">
              <MapPin size={16} />
              {job.location}
            </div>

            <div className="flex items-center gap-1">
              <IndianRupee size={16} />
              {job.salary}
            </div>

            <div className="flex items-center gap-1">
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
          <div className="mt-6 flex items-center justify-between">

            <Button
              type="button"
              variant={saved ? "default" : "outline"}
              onClick={handleSaveJob}
            >
              <Heart
                className={`mr-2 h-4 w-4 ${
                  saved ? "fill-current" : ""
                }`}
              />

              {saved ? "Saved" : "Save Job"}
            </Button>


            <Button
              asChild
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={job.applyLink}
                target="_blank"
                rel="noreferrer"
              >
                Apply Now

                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>

          </div>

        </CardContent>
      </Card>


      {/* Job Details */}
      <JobDetailsDialog
        open={open}
        onOpenChange={setOpen}
        job={job}
      />
    </>
  );
};

export default JobCard;